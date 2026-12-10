const basePath = process.env.GITHUB_PAGES === 'true' ? '/my-portofolio' : '';
export default { output: 'export', trailingSlash: true, basePath, images: { unoptimized: true }, env: { NEXT_PUBLIC_BASE_PATH: basePath } };
