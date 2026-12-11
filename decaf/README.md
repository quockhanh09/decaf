# React + Vite

Trang web công khai của hệ thống tra cứu pháp luật Việt Nam. Xem [README gốc](../README.md) để biết cách chạy cùng backend ([`BE-decaf/my-node-app`](../BE-decaf/my-node-app)) và CMS ([`CMS-decaf`](../CMS-decaf)). Nếu không có backend, trang vẫn chạy được nhờ dữ liệu mẫu trong `src/data/law.js`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
