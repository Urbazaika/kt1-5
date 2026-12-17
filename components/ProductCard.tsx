import Image from "next/image";
import type { Product } from "@/data/products";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <article className="w-full bg-white rounded-3xl p-4 shadow-sm">
            <div className="bg-slate-100 rounded-2xl aspect-square overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.title}
                    width={600}
                    height={600}
                    className="w-full h-full object-contain"
                />
            </div>

            <h3 className="text-xl font-bold mt-4 lowercase">{product.title}</h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                {product.description}
            </p>

            <div className="flex flex-col items-start">
                <p className="text-sm text-gray-600 mt-2">
                    {product.price.toLocaleString("ru-RU")} ₽
                </p>
                <button className="mt-4 bg-blue-900 text-white rounded-full px-6 py-2 uppercase text-xs transition-colors duration-200 hover:bg-blue-800">
                    в корзину
                </button>
            </div>
        </article>
    );
}