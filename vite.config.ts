import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({base:"./",plugins:[tailwindcss()],server:{watch:{usePolling:true,interval:250}}});
