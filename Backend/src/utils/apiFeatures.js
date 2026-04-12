class ApiFeatures {
  constructor(query, queryString) {
    this.query = query; // mongoose query
    this.queryString = queryString; // req.query
  }

  // 🔍 Search
  search() {
    if (this.queryString.keyword) {
      const keyword = this.queryString.keyword;

      this.query = this.query.find({
        $or: [
          { title: { $regex: keyword, $options: "i" } },
          { company: { $regex: keyword, $options: "i" } },
        ],
      });
    }
    return this;
  }

  // 🎯 Filter
  filter() {
    let queryObj = { ...this.queryString };

    // remove unwanted fields
    const excludedFields = ["keyword", "page", "limit", "sort"];
    excludedFields.forEach((el) => delete queryObj[el]);

    // salary filter (gte, lte)
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(
      /\b(gte|lte|gt|lt)\b/g,
      (match) => `$${match}`
    );

    this.query = this.query.find(JSON.parse(queryStr));

    return this;
  }

  // 📄 Pagination
  pagination(resultPerPage = 10) {
    const currentPage = Number(this.queryString.page) || 1;
    const skip = resultPerPage * (currentPage - 1);

    this.query = this.query.limit(resultPerPage).skip(skip);

    return this;
  }

  // 🔃 Sorting
  sort() {
    if (this.queryString.sort) {
      this.query = this.query.sort(this.queryString.sort);
    } else {
      this.query = this.query.sort("-createdAt"); // latest first
    }

    return this;
  }
}

export default ApiFeatures;