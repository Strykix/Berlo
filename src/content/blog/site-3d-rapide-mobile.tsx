import Link from "next/link";

export default function Texte() {
  return (
    <>
      <p className="bref">L&apos;accueil de berlo.fr montre un ordinateur qui s&apos;ouvre quand on fait défiler la page. C&apos;était fluide sur mon Mac, et ça accrochait sur un téléphone Android. J&apos;ai trouvé trois points à alléger, et le plus lourd n&apos;était pas la 3D.</p>

      <figure className="large">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/metiers/accueil-mobile.webp" width={1920} height={987} loading="lazy" decoding="async" alt="Quatre moments de la page d'accueil de berlo.fr sur un téléphone : l'ordinateur fermé, le site d'une agence de DJs, une boutique en ligne et une recherche" />
        <figcaption>Quatre moments de la page, à la taille d&apos;un téléphone.</figcaption>
      </figure>

      <h2>Deux films décodés en même temps</h2>
      <p>Au milieu de la page, l&apos;écran de l&apos;ordinateur grandit jusqu&apos;à remplir le téléphone, puis un second site prend la place du premier. J&apos;avais préparé ces deux films en très haute définition, 1080 × 2338 points, avec des couleurs sur 10 bits. Pendant le passage de l&apos;un à l&apos;autre, le téléphone devait décoder les deux.</p>
      <p>Un téléphone récent lit un film pareil sans effort. Deux films pendant qu&apos;on fait défiler, c&apos;est une autre affaire, surtout quand la puce n&apos;a pas de circuit prévu pour ce format et que le processeur fait tout le travail.</p>
      <p>Pour Android, j&apos;ai réencodé les films en H.264, un format lu depuis longtemps par les téléphones, dans une taille plus proche de celle de l&apos;écran. Et sur téléphone, la page ne lit plus qu&apos;un film à la fois : le premier s&apos;arrête quand le second prend le dessus.</p>

      <h2>Des effets repeints à chaque image</h2>
      <p>Certains effets se dessinent une fois, puis la carte graphique déplace le résultat. D&apos;autres obligent le navigateur à tout repeindre à chaque image : un cercle qui découpe la page en grandissant, un masque, un bloc dont la hauteur change. J&apos;en avais plusieurs, en plein écran.</p>
      <p>La carte graphique s&apos;en charge maintenant, ou bien je les ai remplacés par des déplacements et des changements d&apos;opacité. À l&apos;œil, la page est la même.</p>

      <h2>De la 3D en CSS</h2>
      <p>Les feuilles de style savent incliner un élément dans l&apos;espace. C&apos;est commode, mais chaque navigateur s&apos;y prend à sa façon, avec parfois des bords en escalier ou des scintillements selon l&apos;appareil. L&apos;écran de mon ordinateur était posé ainsi sur la photo.</p>
      <p>J&apos;ai tout réuni dans une seule toile WebGL, la technique des cartes et des jeux en ligne. La page lui confie les photos et les films, et la carte graphique les dessine ensemble. Si WebGL n&apos;est pas disponible, un dessin plus léger prend le relais, et le texte reste lisible dans tous les cas.</p>

      <h2>Ce que disent les mesures</h2>
      <p>J&apos;ai comparé l&apos;ancienne page et la nouvelle à la taille d&apos;un téléphone. Les deux premières lignes se lisent directement dans le navigateur. La troisième additionne le travail de la page pendant 12 secondes de défilement, dans un Chrome privé de carte graphique. Trois passages ont donné le même écart.</p>
      <div className="defile" tabIndex={0} role="region" aria-label="Mesures avant et après">
        <table>
          <thead><tr><th scope="col">Pendant le défilement</th><th scope="col">Ancienne page</th><th scope="col">Nouvelle page</th></tr></thead>
          <tbody>
            <tr><th scope="row">Films décodés à la fois, au plus</th><td>2</td><td>1</td></tr>
            <tr><th scope="row">Points à décoder par image, au plus</th><td>5 millions</td><td>1,7 million</td></tr>
            <tr><th scope="row">Travail de la page pour 12 secondes</th><td>1,4 s</td><td>0,7 s</td></tr>
          </tbody>
        </table>
      </div>
      <p>J&apos;ai aussi compté les images affichées en retard. Le résultat changeait trop d&apos;un passage à l&apos;autre, selon ce que mon ordinateur faisait à côté, alors je ne publie pas ce chiffre. Sans carte graphique, le dessin lui-même coûte à peu près autant qu&apos;avant. Ces mesures comparent deux versions sur un ordinateur, et rien ne remplace un essai sur un téléphone.</p>

      <h2>Comment vérifier votre propre site</h2>
      <ol>
        <li>Ouvrez-le sur un téléphone Android de milieu de gamme, pas sur le dernier modèle.</li>
        <li>Faites défiler doucement, puis d&apos;un grand coup de pouce, et regardez si le texte suit le doigt.</li>
        <li>Coupez le wifi et comptez les secondes avant de pouvoir lire.</li>
        <li>Entrez l&apos;adresse dans <a href="https://pagespeed.web.dev/" rel="noopener" target="_blank">PageSpeed Insights</a>, l&apos;outil gratuit de Google.</li>
      </ol>
      <p>Google retient trois mesures. Le plus grand élément de la page s&apos;affiche en 2,5 secondes au plus, un geste obtient une réponse en 200 millisecondes au plus, et la mise en page ne saute pas (0,1 au plus sur son échelle). Ces seuils doivent être tenus pour 75 % des visites, sur mobile et sur ordinateur séparément.</p>

      <h2>Faut-il renoncer à la 3D ?</h2>
      <p>Je ne crois pas. Une photo trop lourde ralentit une page autant qu&apos;une animation. Ce qui compte, c&apos;est l&apos;ordre : le texte et le bouton d&apos;appel d&apos;abord, la mise en scène ensuite, et une version calme pour les visiteurs qui ont demandé moins de mouvement.</p>
      <p>C&apos;est encore plus important pour une <Link href="/sites/e-commerce">boutique en ligne</Link>, où l&apos;on achète souvent debout, d&apos;une main, avec un réseau moyen.</p>
    </>
  );
}
