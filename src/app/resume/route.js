import { readFile } from 'fs/promises';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'src', 'assets', 'Apurv_Sinha_Resume.pdf');
    const fileBuffer = await readFile(filePath);

    return new Response(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline; filename="Apurv_Sinha_Resume.pdf"',
      },
    });
  } catch (error) {
    console.error('Error serving resume PDF:', error);
    return new Response('Resume not found', { status: 404 });
  }
}
