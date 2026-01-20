import { FaBookOpen } from "react-icons/fa";
import Link from "next/link";
function Navbar() {
  return (
    <>
      <div className="w-full bg-black flex justify-between py-1.5 px-6 items-center sticky top-0 left-0 z-50">
        <Link href={"/"}>
          <FaBookOpen size={45} className="text-white" />
        </Link>

        <ul className="text-white flex gap-3 text-2xl font-inter capitalize">
          <li>
            <Link className="active:underline" href="/">
              home
            </Link>
          </li>
          <li>
            <Link href="/List">list</Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
