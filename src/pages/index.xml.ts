import type { APIRoute } from 'astro';
import { createLocaleRssResponse } from './rss.xml';

export const GET: APIRoute = async ({ site }) => createLocaleRssResponse('zh-cn', site);
