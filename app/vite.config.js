import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 한 파일(HTML)로 빌드해 링크 하나로 공유할 수 있게 합니다.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
})
