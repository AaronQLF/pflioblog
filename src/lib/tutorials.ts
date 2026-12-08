import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const TUTORIALS_DIR = path.join(process.cwd(), 'content/tutorials');

export interface Tutorial {
    folder: string;
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    difficulty?: string;
    order?: number;
    tags: string[];
    readingTime: number;
    content: string;
}

export type TutorialMeta = Omit<Tutorial, 'content'>;

export interface TutorialFolderMeta {
    slug: string;
    title: string;
    description: string;
    icon: string;
    order?: number;
    tags: string[];
    tutorialCount: number;
    latestDate?: string;
    tutorials: TutorialMeta[];
}

interface RawFolderConfig {
    title?: string;
    description?: string;
    icon?: string;
    order?: number;
    tags?: string[];
}

function getReadingTime(content: string): number {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}

function formatSlugAsTitle(slug: string): string {
    return slug
        .split(/[-_]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}

function readFolderConfig(folderPath: string): RawFolderConfig {
    const configPath = path.join(folderPath, 'folder.json');
    if (!fs.existsSync(configPath)) return {};
    try {
        const raw = fs.readFileSync(configPath, 'utf-8');
        return JSON.parse(raw) as RawFolderConfig;
    } catch {
        return {};
    }
}

export function getAllTutorialFolderSlugs(): string[] {
    if (!fs.existsSync(TUTORIALS_DIR)) return [];
    return fs
        .readdirSync(TUTORIALS_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
        .map((entry) => entry.name);
}

export function getTutorialsInFolder(folderSlug: string): TutorialMeta[] {
    const folderPath = path.join(TUTORIALS_DIR, folderSlug);
    if (!fs.existsSync(folderPath) || !fs.statSync(folderPath).isDirectory()) {
        return [];
    }

    const files = fs
        .readdirSync(folderPath)
        .filter((file) => file.endsWith('.md'));

    return files
        .map((file) => {
            const slug = file.replace(/\.md$/, '');
            const filePath = path.join(folderPath, file);
            const raw = fs.readFileSync(filePath, 'utf-8');
            const { data, content } = matter(raw);

            return {
                folder: folderSlug,
                slug,
                title: data.title ?? formatSlugAsTitle(slug),
                date: data.date ? String(data.date) : '',
                excerpt: data.excerpt ?? '',
                difficulty: data.difficulty ? String(data.difficulty) : undefined,
                order: typeof data.order === 'number' ? data.order : undefined,
                tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
                readingTime: getReadingTime(content),
            };
        })
        .sort((a, b) => {
            if (a.order !== undefined && b.order !== undefined && a.order !== b.order) {
                return a.order - b.order;
            }
            if (a.order !== undefined) return -1;
            if (b.order !== undefined) return 1;
            const dateDiff = new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime();
            if (dateDiff !== 0) return dateDiff;
            return a.title.localeCompare(b.title);
        });
}

export function getTutorialFolder(folderSlug: string): TutorialFolderMeta | null {
    const folderPath = path.join(TUTORIALS_DIR, folderSlug);
    if (!fs.existsSync(folderPath) || !fs.statSync(folderPath).isDirectory()) {
        return null;
    }

    const config = readFolderConfig(folderPath);
    const tutorials = getTutorialsInFolder(folderSlug);
    const dates = tutorials
        .map((t) => t.date)
        .filter(Boolean)
        .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    return {
        slug: folderSlug,
        title: config.title ?? formatSlugAsTitle(folderSlug),
        description: config.description ?? `Tutorials and guides in ${formatSlugAsTitle(folderSlug)}.`,
        icon: config.icon ?? '📁',
        order: typeof config.order === 'number' ? config.order : undefined,
        tags: Array.isArray(config.tags) ? config.tags.map(String) : [],
        tutorialCount: tutorials.length,
        latestDate: dates[0],
        tutorials,
    };
}

export function getAllTutorialFolders(): TutorialFolderMeta[] {
    return getAllTutorialFolderSlugs()
        .map((slug) => getTutorialFolder(slug))
        .filter((folder): folder is TutorialFolderMeta => folder !== null)
        .sort((a, b) => {
            if (a.order !== undefined && b.order !== undefined && a.order !== b.order) {
                return a.order - b.order;
            }
            if (a.order !== undefined) return -1;
            if (b.order !== undefined) return 1;
            return a.title.localeCompare(b.title);
        });
}

export function getAllTutorialParams(): Array<{ folder: string; slug: string }> {
    const folders = getAllTutorialFolderSlugs();
    const params: Array<{ folder: string; slug: string }> = [];

    for (const folder of folders) {
        const tutorials = getTutorialsInFolder(folder);
        for (const tutorial of tutorials) {
            params.push({ folder, slug: tutorial.slug });
        }
    }

    return params;
}

export function getTutorialBySlug(folderSlug: string, slug: string): Tutorial | null {
    const filePath = path.join(TUTORIALS_DIR, folderSlug, `${slug}.md`);
    if (!fs.existsSync(filePath)) return null;

    const raw = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(raw);

    return {
        folder: folderSlug,
        slug,
        title: data.title ?? formatSlugAsTitle(slug),
        date: data.date ? String(data.date) : '',
        excerpt: data.excerpt ?? '',
        difficulty: data.difficulty ? String(data.difficulty) : undefined,
        order: typeof data.order === 'number' ? data.order : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        readingTime: getReadingTime(content),
        content,
    };
}
