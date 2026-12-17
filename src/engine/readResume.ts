// Use a local module worker, including in the single-file build opened via file://.
import workerText from 'pdfjs-dist/build/pdf.worker.min.mjs?raw'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'

export async function readResume(file: File): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase()
  if (ext === 'txt' || ext === 'md') {
    const data = await file.arrayBuffer()
    let text: string
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(data)
    } catch {
      text = new TextDecoder('gb18030').decode(data)
    }
    if (!text.trim()) throw new Error('文件中没有文字，请重新选择。')
    return text.trim()
  }
  if (ext !== 'pdf') throw new Error('请选择 .txt、.md 或 .pdf 格式的简历。')
  const workerUrl = URL.createObjectURL(new Blob([workerText], { type: 'text/javascript' }))
  GlobalWorkerOptions.workerSrc = workerUrl
  const task = getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    useSystemFonts: true,
    useWasm: false,
  })
  try {
    const doc = await task.promise
    const lines: string[] = []
    for (let index = 1; index <= doc.numPages; index++) {
      const page = await doc.getPage(index)
      const { items } = await page.getTextContent()
      let line = ''
      for (const item of items) {
        if (!('str' in item)) continue
        line += item.str
        if (item.hasEOL) {
          lines.push(line.trim())
          line = ''
        }
      }
      if (line.trim()) lines.push(line.trim())
      page.cleanup()
    }
    const text = lines.filter(Boolean).join('\n').trim()
    if (!text || !/[\p{L}\p{N}]/u.test(text))
      throw new Error('图片或扫描件没有可提取的文字，请先识别文字后再粘贴。')
    return text
  } catch (err) {
    if (err instanceof Error) {
      if (err.name === 'PasswordException') throw new Error('此 PDF 有密码，请解密后重试或粘贴文本。')
      if (err.message.includes('扫描件')) throw err
    }
    throw new Error('无法读取此 PDF，请检查文件是否完整，或直接粘贴简历文字。')
  } finally {
    await task.destroy().catch(() => {})
    URL.revokeObjectURL(workerUrl)
  }
}
