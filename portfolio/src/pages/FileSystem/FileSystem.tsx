import ProjectLayout from '../../components/ProjectLayout/ProjectLayout'
import ProjectMedia from '../../components/ProjectMedia/ProjectMedia'
import { fileSystem } from '../../data/projects'

function FileSystem() {
  return (
    <ProjectLayout project={fileSystem}>
      <ProjectMedia media={fileSystem.preview} />
      <h2>Project overview</h2>
      {fileSystem.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <h2>Splitting the free list</h2>
      <p>
        The file allocation table stores the index of the next block in a chain.
        To allocate space, I walk the free list from its head. On the last
        requested block, I have to remember the next index before replacing it
        with the end marker. Otherwise the rest of the free list becomes unreachable.
      </p>
      <p>
        The excerpt above shows that step. The allocator then moves the free-list
        head to the saved index and writes the table and volume control block back
        to disk.
      </p>
      <p><a href={fileSystem.preview.url}>Allocation loop in fsFreeSpace.c ↗</a></p>
      <h2>Opening an existing volume</h2>
      <p>
        At startup the file system reads block zero and checks the volume
        signature and block size. When they match, it loads the existing
        allocation table. Otherwise it initializes the volume. The shell starts
        in the root directory.
      </p>
      <p><a href="https://github.com/acruzgarcia21/FileSystem/blob/c519c07d024620ed8a7154c2e3aece9da13610a6/fsInit.c#L30-L80">Volume initialization in fsInit.c ↗</a></p>
    </ProjectLayout>
  )
}

export default FileSystem
