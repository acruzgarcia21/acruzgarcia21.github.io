import ProjectLayout from '../../components/ProjectLayout/ProjectLayout'
import ProjectMedia from '../../components/ProjectMedia/ProjectMedia'
import { marketplace } from '../../data/projects'

function Marketplace() {
  return (
    <ProjectLayout project={marketplace}>
      <ProjectMedia media={marketplace.preview} />
      <h2>Project overview</h2>
      {marketplace.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <h2>Publishing a listing</h2>
      <p>
        A seller can attach multiple photos, but a search result only needs one.
        Our listing controller inserts the listing and its ordered image records
        in one MySQL transaction. The search query joins only the first image,
        so a listing with six photos still occupies one row in the results.
      </p>
      <p>
        <a href="https://github.com/acruzgarcia21/SFSU-Marketplace/blob/0a6994c377b2ec2019c40163ef94893bd38c2494/application/Backend/controllers/listingControllers.js#L107-L203">Listing creation ↗</a>
        {' · '}
        <a href="https://github.com/acruzgarcia21/SFSU-Marketplace/blob/0a6994c377b2ec2019c40163ef94893bd38c2494/application/Backend/controllers/searchController.js#L3-L60">Search query ↗</a>
      </p>
      <h2>From development to deployment</h2>
      <p>
        I configured the EC2 server, set up NGINX and used PM2 to manage the
        Node.js process. My role spanned both sides of the release, from building
        the pages sellers use to manage listings to running the application on AWS.
      </p>
    </ProjectLayout>
  )
}

export default Marketplace
