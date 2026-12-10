// 可信插件直连宿主 window.tengen（ADR-0023 信任模型）的最小类型声明，
// 仅声明本插件用到的 fs 子集，与 desktop-app preload/fs-types.ts 保持一致。

interface TengenFsFileRef {
	name: string;
	path: string;
	relPath: string;
}

interface TengenFsApi {
	listFilesRecursive(rootPath: string): Promise<TengenFsFileRef[]>;
	watchDir(dirPath: string): Promise<void>;
	unwatchDir(dirPath: string): Promise<void>;
	onDirChanged(handler: (dirPath: string) => void): () => void;
}

interface TengenWindowApi {
	captureRegion(
		rect: { x: number; y: number; width: number; height: number },
		defaultFileName: string,
	): Promise<string | null>;
}

interface Window {
	tengen: {
		fs: TengenFsApi;
		window: TengenWindowApi;
	};
}
