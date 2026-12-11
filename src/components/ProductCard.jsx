import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";

export default function ProductCard({ medicine, category }) {
  return (
    <article className="group card-surface flex h-full flex-col overflow-hidden">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#edf3f4] p-7">
        <ProductImage
          src={medicine.image}
          name={medicine.name}
          dosageForm={medicine.dosageForm}
          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-navy shadow-sm">
          {category?.name || "Medicine"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-medgreen">{medicine.composition}</p>
        <h3 className="mt-2 text-xl font-semibold">{medicine.name}</h3>
        <p className="mt-3 text-sm leading-6 text-ink/65">{medicine.dosageForm}</p>
        <Link
          to={`/products/${medicine.id}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-medgreen"
        >
          View details <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
