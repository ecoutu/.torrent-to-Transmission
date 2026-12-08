import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { fetchRouterStorageStatus } from '@/utils/router-storage';

describe('router storage status', () => {
    const fetchMock = vi.fn<typeof fetch>();

    beforeEach(async () => {
        fakeBrowser.reset();
        vi.stubGlobal('fetch', fetchMock);
        fetchMock.mockReset();
        vi.spyOn(fakeBrowser.permissions, 'contains').mockImplementation(async () => true as never);
        await fakeBrowser.storage.local.set({
            storageURL: 'http://10.52.64.203/custom/storage.asp',
            storageUser: 'router-user',
            storagePass: 'router-pass'
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('fetches and parses the router storage JSON with Basic Auth', async () => {
        fetchMock.mockResolvedValue(Response.json({
            status: 'online',
            mount: '/media/Main',
            total_bytes: 500_000_000_000,
            used_bytes: 50_000_000_000,
            available_bytes: 450_000_000_000,
            used_percent: 10
        }));

        const result = await fetchRouterStorageStatus();

        expect(result).toEqual({
            kind: 'online',
            totalBytes: 500_000_000_000,
            usedBytes: 50_000_000_000,
            availableBytes: 450_000_000_000,
            usedPercent: 10
        });
        expect(fetchMock).toHaveBeenCalledWith(
            'http://10.52.64.203/custom/storage.asp',
            expect.objectContaining({
                method: 'GET',
                credentials: 'omit',
                cache: 'no-store',
                headers: {
                    Accept: 'application/json',
                    Authorization: 'Basic ' + btoa('router-user:router-pass')
                }
            })
        );
    });

    it('reports missing host permission without making a request', async () => {
        vi.mocked(fakeBrowser.permissions.contains).mockImplementation(async () => false as never);

        const result = await fetchRouterStorageStatus();

        expect(result).toEqual({ kind: 'permission' });
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it('reports rejected router credentials', async () => {
        fetchMock.mockResolvedValue(new Response('', { status: 401 }));

        const result = await fetchRouterStorageStatus();

        expect(result).toEqual({
            kind: 'error',
            message: 'Router rejected the username or password.'
        });
    });

    it('keeps the feature disabled when no endpoint is configured', async () => {
        await fakeBrowser.storage.local.set({ storageURL: '' });

        const result = await fetchRouterStorageStatus();

        expect(result).toEqual({ kind: 'disabled' });
        expect(fetchMock).not.toHaveBeenCalled();
    });
});
