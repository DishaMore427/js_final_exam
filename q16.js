"use strict";
class Category {
    categoryName;
    categoryCode;
    description;
    constructor(categoryName, categoryCode, description) {
        this.categoryName = categoryName;
        this.categoryCode = categoryCode;
        this.description = description;
    }
}
const c = new Category("zukh ", 987, "wadku");
console.log(c);
