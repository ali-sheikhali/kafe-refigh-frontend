import CheckScreen from "@/features/Navbar/CheckScreen";

export default function NavBar() {
  return (
    <nav className="bg-secondary md:bg-primary w-full h-10.5 md:h-12.5 flex items-center">
      <div className="w-11/12 mx-auto">
        <CheckScreen />
      </div>
    </nav>
  );
}
