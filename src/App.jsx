export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center flex-col gap-4">
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md">
        Click me
      </button>
      <button className="btn btn-primary">Click me</button>
      <select className="select select-bordered w-full max-w-xs">
        <option disabled selected>
          Who shot first?
        </option>
        <option>Han Solo</option>
        <option>Greedo</option>
      </select>
    </div>
  );
}
