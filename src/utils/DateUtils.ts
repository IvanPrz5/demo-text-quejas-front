export class DateUtils {
  static formatDateTime(dateTimeString: string) {
    const date = new Date(dateTimeString);

    // Formatear fecha como DD-MM-YYYY
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    // Formatear hora en formato 12 horas con a.m./p.m.
    let hours = date.getHours();
    const ampm = hours >= 12 ? "p.m." : "a.m.";
    hours = hours % 12;
    hours = hours ? hours : 12; // La hora 0 se convierte en 12
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${day}-${month}-${year} ${hours}:${minutes} ${ampm}`;
  }
}
