function Home() {
  const name = localStorage.getItem("userName");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <h1 className="text-4xl text-white font-bold">
        Welcome {name}
      </h1>
    </div>
  );
}

export default Home;
