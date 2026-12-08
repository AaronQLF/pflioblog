import Header from '@/components/Header';
import FadeIn from '@/components/FadeIn';
import TutorialsExplorer from '@/components/TutorialsExplorer';
import { getAllTutorialFolders } from '@/lib/tutorials';

export const metadata = {
    title: 'Tutorials | Aaron (Haroun) Guessous',
    description: 'Folder-organized tutorials and advanced methods by Aaron (Haroun) Guessous.',
};

export default function TutorialsPage() {
    const folders = getAllTutorialFolders();

    return (
        <main className="min-h-screen pb-16">
            <Header />
            <div className="container mt-6 sm:mt-8">
                <FadeIn>
                    <TutorialsExplorer folders={folders} />
                </FadeIn>
            </div>
        </main>
    );
}
