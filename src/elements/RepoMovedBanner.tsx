import { HiOutlineArrowRight, HiOutlineInformationCircle } from 'solid-icons/hi';
import { REPO, REPO_URL } from '../lib/latestRelease';

function RepoMovedBanner() {
  return (
    <div class="relative z-20 bg-green-400 text-slate-900">
      <div class="mx-auto flex max-w-screen-xl flex-col items-center justify-center gap-1 px-4 py-2 text-center text-sm sm:flex-row sm:gap-3">
        <p>
          <HiOutlineInformationCircle class="mb-0.5 mr-1 inline-flex size-4" />
          The Jex repository has moved from <code class="font-semibold">jexactyl/jexactyl</code> to <code class="font-semibold">{REPO}</code>.
        </p>
        <a href={REPO_URL} class="font-semibold underline underline-offset-2 hover:text-slate-700">
          View on GitHub <HiOutlineArrowRight class="mb-0.5 inline-flex" />
        </a>
      </div>
    </div>
  );
}

export default RepoMovedBanner;
