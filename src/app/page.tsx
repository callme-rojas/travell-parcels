import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data, error } = await supabase.from('tu_tabla').select('*')
  
  console.log('Data:', data)
  console.log('Error:', error)

  return (
    <main className="p-8 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Conexión a Supabase</h1>
      <pre className="bg-zinc-100 p-4 rounded-md">{JSON.stringify(data, null, 2)}</pre>
    </main>
  )
}
