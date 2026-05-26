# neon80_driver

`neon80_driver` 是一个面向 AM Neon 80 键盘的配置工具前端项目，基于 `Next.js 14`、`React 18`、`TypeScript` 构建。当前仓库采用 `App Router` 作为页面入口，neon80 应用代码集中在 `src/804` 目录中。

从代码结构来看，这个项目的核心能力主要包括：

- 键位配置
- RGB 灯效配置
- 在线灯效库浏览、上传、应用
- 固件相关面板
- 设备连接状态检测与面板切换

## 技术栈

- `Next.js 14`
- `React 18`
- `TypeScript`
- `Redux Toolkit`
- `wouter`
- `i18next`
- `Chakra UI`
- `Ant Design`

## 快速启动

安装依赖：

```bash
npm install
```

本地开发：

```bash
npm run dev
```

如果希望使用固定端口 `9527`：

```bash
npm run local
```

构建静态导出版本：

```bash
npm run build
```

构建普通 Next 服务端版本：

```bash
npm run build:server
```

执行 lint：

```bash
npm run lint
```

## 目录总览

```text
.
├─ app/
├─ public/
├─ src/
│  └─ 804/
│     ├─ __tests__/
│     ├─ assets/
│     ├─ components/
│     │  ├─ menus/
│     │  ├─ panes/
│     │  │  └─ light-library/
│     │  ├─ update/
│     │  └─ widget/
│     ├─ graphify-out/
│     ├─ light-library/
│     │  └─ __tests__/
│     ├─ locales/
│     ├─ shims/
│     ├─ store/
│     ├─ types/
│     └─ utils/
├─ next.config.js
├─ package.json
├─ tailwind.config.ts
└─ tsconfig.json
```

## 目录说明

### 根目录

- [`app/`](app): Next.js App Router 页面入口目录，负责把页面挂接到 `src/804` 中的 neon80 应用。
- [`public/`](public): 公共静态资源目录，包含全局样式、字体、键盘相关图片等。
- [`src/`](src): 主源码目录，neon80 应用代码集中在 `src/804`。
- [`package.json`](package.json): 项目依赖与脚本入口。
- [`next.config.js`](next.config.js): Next.js 构建配置。`npm run build` 会打开 `NEXT_EXPORT=true`，将产物导出到 `dist/`。
- [`tsconfig.json`](tsconfig.json): TypeScript 配置。
- [`tailwind.config.ts`](tailwind.config.ts): Tailwind 配置文件，供样式体系扩展时使用。

### app/

- [`app/layout.tsx`](app/layout.tsx): 顶层布局，负责挂载全局样式并定义页面 metadata。
- [`app/page.tsx`](app/page.tsx): 页面入口，直接渲染 `src/804/Root`。

可以把入口链路理解为：

```text
app/page.tsx
  -> src/804/Root.tsx
    -> Redux Provider + i18n Provider
      -> src/804/Routes.tsx
        -> Menu / Home / 各功能面板
```

### public/

- [`public/globals.css`](public/globals.css): 全局样式入口。
- [`public/fonts/`](public/fonts): 项目使用到的字体资源。
- 其它图片资源主要用于页面基础展示。

### src/804/

这是 neon80 应用的主目录。

- [`src/804/Root.tsx`](src/804/Root.tsx): 组装 Redux 和 i18n Provider，是 neon80 应用的顶层入口。
- [`src/804/Routes.tsx`](src/804/Routes.tsx): 使用 `wouter` 管理页面切换，当前路由采用 hash 风格。
- [`src/804/routes-config.ts`](src/804/routes-config.ts): 定义主面板路由表，当前包含 `Key`、`RGB`、`Library`、`Firmware`。
- [`src/804/Home.tsx`](src/804/Home.tsx): 根据设备是否连接，决定展示业务面板还是连接引导面板。
- [`src/804/i18n.ts`](src/804/i18n.ts): 国际化初始化逻辑，当前包含中英文资源。

### src/804/components/

neon80 应用的组件目录。

- [`src/804/components/menus/`](src/804/components/menus): 左侧或主导航菜单相关实现。
- [`src/804/components/panes/`](src/804/components/panes): 主功能面板目录，键位、RGB、灯效库、固件等页面逻辑都在这里。
- [`src/804/components/panes/light-library/`](src/804/components/panes/light-library): 在线灯效库 UI 组件，包括列表、详情、预览、上传按钮等。
- [`src/804/components/update/`](src/804/components/update): 更新相关 UI 组件。
- [`src/804/components/widget/`](src/804/components/widget): 布局与控件封装目录。
- [`src/804/components/ConnectDevicePanel.tsx`](src/804/components/ConnectDevicePanel.tsx): 设备未连接时的引导面板。

### src/804/light-library/

这是灯效库相关的逻辑层，和 `components/panes/light-library` 的 UI 层配合工作。

- [`src/804/light-library/api-client.ts`](src/804/light-library/api-client.ts): 灯效库接口请求封装。
- [`src/804/light-library/base-url.ts`](src/804/light-library/base-url.ts): 灯效库后端地址定义。
- [`src/804/light-library/payload.ts`](src/804/light-library/payload.ts): 灯效数据结构转换与 payload 处理。
- [`src/804/light-library/device-push.ts`](src/804/light-library/device-push.ts): 将灯效内容下发到设备的逻辑。
- [`src/804/light-library/apply.ts`](src/804/light-library/apply.ts): 灯效应用流程封装。
- [`src/804/light-library/editor-bridge.ts`](src/804/light-library/editor-bridge.ts): 编辑器桥接逻辑。
- [`src/804/light-library/__tests__/`](src/804/light-library/__tests__): 灯效 payload 与设备推送相关测试。

如果你要修改在线灯效库，通常会同时涉及这两个目录：

- `src/804/components/panes/light-library/`
- `src/804/light-library/`

前者负责页面与交互，后者负责接口、协议和应用逻辑。

### src/804/store/

Redux 状态管理目录。

- [`src/804/store/index.ts`](src/804/store/index.ts): Store 初始化。
- [`src/804/store/devicesSlice.ts`](src/804/store/devicesSlice.ts): 设备状态切片。
- [`src/804/store/devicesThunks.ts`](src/804/store/devicesThunks.ts): 设备相关异步逻辑。
- [`src/804/store/remapSlice.ts`](src/804/store/remapSlice.ts): 键位映射状态。
- [`src/804/store/rgbSlice.ts`](src/804/store/rgbSlice.ts): RGB 配置状态。
- [`src/804/store/hooks.ts`](src/804/store/hooks.ts): 类型化 hooks 封装。

### src/804/locales/

国际化文案目录。

- [`src/804/locales/en/translation.json`](src/804/locales/en/translation.json): 英文文案。
- [`src/804/locales/zh/translation.json`](src/804/locales/zh/translation.json): 中文文案。

### src/804/shims/

设备相关依赖的 shim 目录。

- [`src/804/shims/node-hid.ts`](src/804/shims/node-hid.ts)
- [`src/804/shims/usb-detection.ts`](src/804/shims/usb-detection.ts)

这一层用于适配运行环境差异，避免页面逻辑直接依赖底层模块实现。

### src/804/types/

类型定义目录，存放项目内部共享类型和补充声明。

### src/804/utils/

工具函数目录，包含 HID 键盘处理、键盘 API、重试、日志、类型判断等工具。

### src/804/__tests__/

项目级测试目录，目前包含 i18n 运行时相关测试。

### src/804/graphify-out/

这是分析产物目录，不属于日常开发源码。当前 `.gitignore` 已经忽略它，通常不需要手动编辑或纳入版本管理。

## 当前功能面板

从 [`src/804/routes-config.ts`](src/804/routes-config.ts) 可以看到，当前 neon80 应用的主功能面板包括：

- `Key`: 键位配置
- `RGB`: 灯效与颜色配置
- `Library`: 在线灯效库
- `Firmware`: 固件相关功能

## 建议阅读顺序

如果你是第一次接手这个项目，建议按下面顺序看代码：

1. [`package.json`](package.json)：先看脚本和依赖。
2. [`app/page.tsx`](app/page.tsx) 和 [`src/804/Root.tsx`](src/804/Root.tsx)：理解应用入口。
3. [`src/804/Routes.tsx`](src/804/Routes.tsx) 和 [`src/804/routes-config.ts`](src/804/routes-config.ts)：理解页面组织方式。
4. [`src/804/store/`](src/804/store)：理解状态来源。
5. [`src/804/components/panes/`](src/804/components/panes)：进入具体业务面板。
6. [`src/804/light-library/`](src/804/light-library)：如果要改灯效库逻辑，再继续深入这一层。

## 备注

- 当前仓库已经配置了 `.gitignore`，构建产物如 `.next/`、`dist/`、`tsconfig.tsbuildinfo` 不会被纳入版本管理。
- `npm run build` 走的是静态导出模式，适合产出 `dist/` 形式的前端发布包。
- 从当前结构看，项目采用“Next.js 页面入口 + neon80 应用目录”的组织方式；如果后续要扩展多型号键盘，可以参考 `src/804` 这一层的拆分方式继续演进。
