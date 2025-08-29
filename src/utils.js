import { v4 as uuidv4 } from 'uuid';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

/**
 * 生成唯一标识
 * @returns 
 */
export function uniqueId() {
    return uuidv4();
}

/**
 * 获取当前文件目录名
 * @param {*} url 
 * @returns 
 */
export function getDirName(url) {
    return dirname(fileURLToPath(url));
}