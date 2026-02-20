function Navbar() {
  return (
    <nav className="fixed w-full bg-black bg-opacity-80 backdrop-blur-md p-4 flex justify-between">
      <h1 className="font-bold">Özge</h1>
      <div className="space-x-6 text-sm">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
