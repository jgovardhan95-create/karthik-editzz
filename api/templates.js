import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export default async function handler(req, res) {

  if (req.method !== "GET") {
    return res.status(405).json({
      success:false,
      message:"Method not allowed"
    });
  }

  const { data, error } = await supabase
    .from("templates")
    .select("*")
    .order("created_at", {
      ascending:false
    });

  if (error) {
    return res.status(500).json({
      success:false,
      error:error.message
    });
  }

  return res.status(200).json({
    success:true,
    templates:data
  });
}
