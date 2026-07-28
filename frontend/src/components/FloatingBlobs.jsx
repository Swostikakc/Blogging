export default function FloatingBlobs() {
  return (
    <>
      <div
        className="blob w-64 h-64 bg-mustard"
        style={{ top: "10%", left: "5%" }}
      />
      <div
        className="blob w-72 h-72 bg-rust"
        style={{ bottom: "5%", right: "8%", animationDelay: "3s" }}
      />
    </>
  );
}
