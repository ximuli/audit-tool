import { join } from 'path';
import { mkdirSync, promises } from 'fs';
import { uniqueId, getDirName } from './utils.js';

/**
 * 审计项目依赖
 * @param {*} projectRoot 项目根目录
 * @param {*} savePath 保存路径
 */
export async function auditPackage(projectRoot, savePath) {
    // 创建临时工作目录
    const workDir = await createWorkDir();
    console.log('workDir', workDir);
}

async function createWorkDir() {
    // 获取当前文件目录名
    const __dirname = getDirName(import.meta.url);
    // 获取上级目录
    const basePath = join(__dirname, '..');
    // 定义工作目录路径
    const workBasePath = join(basePath, 'work');
    // 确保工作目录存在
    mkdirSync(workBasePath, { recursive: true });

    const workDir = join(workBasePath, uniqueId());
    
    await promises.mkdir(workDir, { recursive: true });
    return workDir;
}
