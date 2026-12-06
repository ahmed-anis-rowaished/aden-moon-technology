import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const googleDriveApiKey = Deno.env.get('GOOGLE_DRIVE_API_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    const { fileId, productData } = await req.json();
    
    console.log('Syncing product from Google Drive, fileId:', fileId);
    
    // Fetch image from Google Drive
    const driveResponse = await fetch(
      `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${googleDriveApiKey}`,
      {
        headers: {
          'Authorization': `Bearer ${googleDriveApiKey}`
        }
      }
    );
    
    if (!driveResponse.ok) {
      throw new Error(`Failed to fetch from Google Drive: ${driveResponse.statusText}`);
    }
    
    const imageBlob = await driveResponse.blob();
    const fileName = `${Date.now()}-${fileId}.jpg`;
    
    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(fileName, imageBlob, {
        contentType: 'image/jpeg',
        upsert: false
      });
    
    if (uploadError) {
      console.error('Storage upload error:', uploadError);
      throw uploadError;
    }
    
    console.log('Image uploaded successfully:', uploadData);
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);
    
    // Insert product data into database
    const { data: productInsert, error: productError } = await supabase
      .from('products')
      .insert({
        ...productData,
        image_url: urlData.publicUrl,
        google_drive_file_id: fileId
      })
      .select()
      .single();
    
    if (productError) {
      console.error('Database insert error:', productError);
      throw productError;
    }
    
    console.log('Product created successfully:', productInsert);
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        product: productInsert,
        imageUrl: urlData.publicUrl
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );
    
  } catch (error) {
    console.error('Error syncing product:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        details: 'Failed to sync product from Google Drive'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400 
      }
    );
  }
});