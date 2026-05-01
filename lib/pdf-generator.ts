import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function exportDesignPdf(element: HTMLElement, fileName = "naksha-report.pdf") {
  const canvas = await html2canvas(element, { scale: 2, backgroundColor: "#0E1117" });
  const img = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const width = 190;
  const height = (canvas.height * width) / canvas.width;
  pdf.addImage(img, "PNG", 10, 10, width, height);
  pdf.save(fileName);
}
