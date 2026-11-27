export declare class CreateProductDto {
    name: string;
    slug: string;
    description?: string;
    price: number;
    stock: number;
    sku: string;
    imageUrl?: string;
    isActive?: boolean;
    categoryId: string;
}
