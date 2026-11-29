import { supabase } from "../config/supabaseClient.js";


export async function createProduct(req, res) {
  const newProduct = req.body;
  const created_at = new Date().toISOString().replace('Z', '000+00:00');
  const { data, status, error } = await supabase.from("products").insert({ ...newProduct, created_at }).select();
  return res.status(status).send({ data, error });
}

export async function readProducts(req, res) {
  const { id } = req.params;
  const query = supabase.from("products").select();
  if (id) query.eq("id", id);
  const { data, status, error } = await query;
  return res.status(status).send({ data, error });
}

export async function updateProduct(req, res) {
  const { id } = req.params;
  const values = req.body;
  const { data, status, error } = await supabase.from("products").update(values).eq("id", id).select();
  return res.status(status).send({ data, error });
}

export async function deleteProduct(req, res) {
  const { id } = req.params;
  const { data, status, error } = await supabase.from("products").delete().eq("id", id).select();
  return res.status(status).send({ data, error });
}
