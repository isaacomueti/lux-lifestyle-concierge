import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { token, action, table, data } = await req.json();

    // Validate token exists (simple check - token was issued by admin-login)
    if (!token) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Verify token format
    try {
      const decoded = atob(token);
      if (!decoded.startsWith("admin:")) {
        throw new Error("Invalid token");
      }
    } catch {
      return new Response(JSON.stringify({ error: "Invalid token" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const allowedTables = ["site_content", "team_members", "cms_collections", "testimonials"];
    if (!allowedTables.includes(table)) {
      return new Response(JSON.stringify({ error: "Invalid table" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let result;

    switch (action) {
      case "list": {
        const { data: rows, error } = await supabase
          .from(table)
          .select("*")
          .order(table === "site_content" ? "section" : "sort_order", { ascending: true });
        if (error) throw error;
        result = rows;
        break;
      }

      case "create": {
        const { data: row, error } = await supabase
          .from(table)
          .insert(data)
          .select()
          .single();
        if (error) throw error;
        result = row;
        break;
      }

      case "update": {
        const { id, ...updateData } = data as Record<string, unknown>;
        if (table === "site_content") {
          (updateData as Record<string, unknown>).updated_at = new Date().toISOString();
        }
        const { data: row, error } = await supabase
          .from(table)
          .update(updateData)
          .eq("id", id)
          .select()
          .single();
        if (error) throw error;
        result = row;
        break;
      }

      case "delete": {
        const { error } = await supabase
          .from(table)
          .delete()
          .eq("id", data!.id);
        if (error) throw error;
        result = { success: true };
        break;
      }

      case "upsert": {
        const { data: row, error } = await supabase
          .from(table)
          .upsert(data, { onConflict: "section,key" })
          .select()
          .single();
        if (error) throw error;
        result = row;
        break;
      }

      case "upload": {
        // Handle image upload - expects base64 data
        const { fileName, fileData, contentType } = data as Record<string, string>;
        const fileBuffer = Uint8Array.from(atob(fileData), (c) => c.charCodeAt(0));
        const { data: uploadResult, error } = await supabase.storage
          .from("site-images")
          .upload(fileName, fileBuffer, { contentType, upsert: true });
        if (error) throw error;
        const { data: urlData } = supabase.storage
          .from("site-images")
          .getPublicUrl(uploadResult.path);
        result = { url: urlData.publicUrl };
        break;
      }

      default:
        return new Response(JSON.stringify({ error: "Invalid action" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
