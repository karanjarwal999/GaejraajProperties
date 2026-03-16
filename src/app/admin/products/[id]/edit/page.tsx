export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <h1>Edit Product {id}</h1>;
}
