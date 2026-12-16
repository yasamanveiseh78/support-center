
import {
  LuPlane,
  LuBuilding2,
  LuTrainFront,
  LuGrid2X2,
  LuPlus,
} from "react-icons/lu";
import Link from "next/link";

const categories = [
  {
    label: "Flight",
    description: "Flight support requests",
    icon: LuPlane,
  },
  {
    label: "Hotel",
    description: "Hotel support requests",
    icon: LuBuilding2,
  },
  {
    label: "Rail",
    description: "Rail support requests",
    icon: LuTrainFront,
  },
  {
    label: "Other",
    description: "Other support requests",
    icon: LuGrid2X2,
  },
];

export default function CategoryNavigation() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1600px] items-center gap-2 overflow-x-auto px-3 py-2 sm:gap-3 sm:px-6">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.label}
              type="button"
              className="group flex min-w-[75px] shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent px-3 py-3 transition hover:border-blue-100 hover:bg-blue-50/60 sm:min-w-0 sm:flex-1 sm:justify-start sm:px-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
                <Icon size={19} />
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  {category.label}
                </p>
                <p className="mt-0.5 whitespace-nowrap text-[10px] text-slate-400">
                  {category.description}
                </p>
              </div>

              <span className="text-xs font-semibold text-slate-700 sm:hidden">
                {category.label}
              </span>
            </button>
          );
        })}

        <Link
          href="/requests/new"
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-blue-700 transition hover:border-blue-200 hover:bg-blue-100 sm:min-w-[150px]"
        >
          <LuPlus size={19} />
          <span className="whitespace-nowrap text-xs font-semibold sm:text-sm">
            New Request
          </span>
        </Link>
      </div>
    </nav>
  );
}
