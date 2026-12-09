import { browser } from 'wxt/browser';

export interface RouterStorageConfig {
    storageURL?: string;
    storageUser?: string;
    storagePass?: string;
}

export type RouterStorageStatus =
    | { kind: 'disabled' }
    | { kind: 'checking' }
    | { kind: 'permission' }
    | { kind: 'online'; totalBytes: number; usedBytes: number; availableBytes: number; usedPercent: number }
    | { kind: 'error'; message: string };

function originPattern(url: string): string | null {
    try {
        const parsed = new URL(url);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
        return parsed.protocol + '//' + parsed.hostname + '/*';
    } catch {
        return null;
    }
}

function basicAuth(user: string, pass: string): string {
    const bytes = new TextEncoder().encode(user + ':' + pass);
    return 'Basic ' + btoa(String.fromCharCode(...bytes));
}

/**
 * Read the fixed storage-status endpoint configured by the user.
 * The endpoint is never accepted from a runtime message or a web page.
 */
export async function fetchRouterStorageStatus(
    config?: RouterStorageConfig
): Promise<RouterStorageStatus> {
    const settings = config ?? await browser.storage.local.get([
        'storageURL', 'storageUser', 'storagePass'
    ]) as RouterStorageConfig;

    const url = (settings.storageURL ?? '').trim();
    if (!url) return { kind: 'disabled' };

    const pattern = originPattern(url);
    if (!pattern) return { kind: 'error', message: 'Enter a valid HTTP or HTTPS storage URL.' };

    try {
        const permitted = await browser.permissions.contains({ origins: [pattern] });
        if (!permitted) return { kind: 'permission' };

        const headers: Record<string, string> = { Accept: 'application/json' };
        if (settings.storageUser || settings.storagePass) {
            headers.Authorization = basicAuth(settings.storageUser ?? '', settings.storagePass ?? '');
        }

        const response = await fetch(url, {
            method: 'GET',
            headers,
            credentials: 'omit',
            cache: 'no-store',
            signal: AbortSignal.timeout(8000)
        });

        if (response.status === 401) {
            return { kind: 'error', message: 'Router rejected the username or password.' };
        }
        if (!response.ok) {
            return { kind: 'error', message: 'Router returned HTTP ' + response.status + '.' };
        }

        const payload: unknown = await response.json();
        if (!payload || typeof payload !== 'object') {
            return { kind: 'error', message: 'Router returned an invalid storage response.' };
        }

        const data = payload as Record<string, unknown>;
        const values = ['total_bytes', 'used_bytes', 'available_bytes', 'used_percent'];
        const metrics = values.map((key) => data[key]);
        if (data.status !== 'online' || metrics.some((value) => typeof value !== 'number' || !Number.isFinite(value))) {
            return {
                kind: 'error',
                message: typeof data.message === 'string' ? data.message : 'Storage mount is unavailable.'
            };
        }

        return {
            kind: 'online',
            totalBytes: Number(data.total_bytes),
            usedBytes: Number(data.used_bytes),
            availableBytes: Number(data.available_bytes),
            usedPercent: Math.max(0, Math.min(100, Number(data.used_percent)))
        };
    } catch (error) {
        return {
            kind: 'error',
            message: error instanceof Error && error.name === 'TimeoutError'
                ? 'Router storage request timed out.'
                : 'Could not reach the router storage endpoint.'
        };
    }
}
