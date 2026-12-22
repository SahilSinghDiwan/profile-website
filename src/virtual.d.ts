declare module "virtual:github-repos" {
  const repos: import("./types").Repo[];
  export default repos;
}

declare module "virtual:public-writing-images" {
  const files: string[];
  export default files;
}
