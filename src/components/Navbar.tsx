
import Link from "next/link";
import { ScanSearch } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 border-b border-[#E5E3DA] bg-[#F5F3ED]/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#244C3B]">
                        <ScanSearch size={21} className="text-white" />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-[#293B31]">
                            ReviewLens
                        </h1>
                        <p className="text-[11px] text-[#77786F]">
                            AI Review Detection System
                        </p>
                    </div>
                </Link>
            </div>
        </nav>
    );
}
