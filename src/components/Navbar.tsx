import Link from "next/link";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-5 bg-gray-200">
      <div>
        <Link href="/">HOME</Link>
      </div>
        <div className=" flex gap-5">
            <Link href="/performance">performance</Link>
            <Link href="/reliability">reliability</Link>
        </div>
    </div>
  );
};
export default Navbar;