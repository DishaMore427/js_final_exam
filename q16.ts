class Category {
  categoryName: string;
  categoryCode: number;
  description: string;
  constructor(categoryName: string, categoryCode: number, description: string) {
    this.categoryName = categoryName;
    this.categoryCode = categoryCode;
    this.description = description;
  }
}
const c = new Category("zukh ", 987, "wadku");
console.log(c);
