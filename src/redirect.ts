const destination = "https://linktr.ee/RustEastCoast";

export default {
  async fetch() {
    return Response.redirect(destination, 301);
  },
} satisfies ExportedHandler;
