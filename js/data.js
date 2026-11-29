/* =========================================================
   EDIT HERE: your content lists
   - PROJECTS : cards on projects.html. Add  img:"images/project1.jpg"  to show a screenshot.
   - TECH     : technology chips, marquee and tech grid.
   - LOGOS    : client logos for the home page. Leave empty to hide the strip.
   ========================================================= */
var PROJECTS = [
  {img:"images/photos/project-1.jpg", title:"Corporate CMS website", kind:"Website", text:"Editor-friendly corporate website on a CMS, with reusable content types and a clear publishing workflow.", tech:["Drupal","PHP"]},
  {img:"images/photos/project-3.jpg", title:"Page speed and caching", kind:"Performance", text:"Cut page load time with theme cleanup, cache settings and image optimisation.", tech:["Drupal","Performance"]},
  {img:"images/photos/project-9.jpg", title:"Multi-site AWS hosting", kind:"Hosting", text:"Redesigned hosting for several sites with load balancing, auto scaling and git-based deploys.", tech:["AWS","Linux"]},
  {img:"images/photos/project-4.jpg", title:"Project search with AI", kind:"New feature", text:"Search agent that answers questions about projects using the site's own content.", tech:["AI / RAG","Python","Drupal"]},
  {img:"images/photos/project-5.jpg", title:"Uptime and log monitor", kind:"Tool", text:"Checks sites around the clock, reads Apache logs and alerts when errors or downtime appear.", tech:["Python","Linux"]},
  {img:"images/photos/project-6.jpg", title:"Bulk SEO update tool", kind:"Tool", text:"Upload a CSV of page and image URLs to update alt text and titles in one go.", tech:["Drupal","PHP","SEO"]}
];

var TECH = [
  ["Drupal","CMS development and modules"],["WordPress","Business sites and blogs"],["PHP","Custom code and back-end logic"],
  ["JavaScript","Front-end behaviour and tooling"],["React","Interactive web applications"],["Node.js","APIs and back-end services"],
  ["Python","Automation and data tools"],["AI RAG","Search and assistants on your content"],["AWS","ALB, RDS, S3, CloudFront, Route 53"],
  ["Linux","Apache, server hardening, logs"],["MySQL","Databases and tuning"],["Java", "Custom code, backend development and application logic"],
  ["Performance","Caching and page speed"],["SEO","Audit fixes and bulk updates"]
];

/* Example:  var LOGOS = [{name:"Client A", img:"images/client-a.png"}]; */
var LOGOS = [];
