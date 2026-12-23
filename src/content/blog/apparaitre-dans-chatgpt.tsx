import Link from "next/link";

const REGLAGE = `User-agent: OAI-SearchBot
User-agent: PerplexityBot
User-agent: Claude-SearchBot
Allow: /

User-agent: GPTBot
User-agent: ClaudeBot
Disallow: /`;

export default function Texte() {
  return (
    <>
      <p className="bref">Personne ne peut garantir une place dans la réponse d&apos;une IA. Vous pouvez en revanche vérifier qu&apos;elle a le droit de lire votre site, qu&apos;elle y trouve des faits précis et qu&apos;elle les retrouve ailleurs. Voici comment je procède.</p>

      <h2>D&apos;abord, laisser entrer les bons robots</h2>
      <p>Chaque assistant envoie plusieurs robots, qui n&apos;ont pas le même rôle. Les uns lisent votre site pour répondre aux questions des gens, les autres pour entraîner les modèles. Vous pouvez accepter les premiers et refuser les seconds.</p>
      <div className="defile" tabIndex={0} role="region" aria-label="Les robots des assistants IA et leur rôle">
        <table>
          <thead><tr><th scope="col">Robot</th><th scope="col">Rôle</th></tr></thead>
          <tbody>
            <tr><td><code>OAI-SearchBot</code><br />OpenAI</td><td>Faire apparaître les sites dans la recherche de ChatGPT</td></tr>
            <tr><td><code>GPTBot</code><br />OpenAI</td><td>Entraîner les modèles</td></tr>
            <tr><td><code>ChatGPT-User</code><br />OpenAI</td><td>Ouvrir une page à la demande d&apos;un utilisateur</td></tr>
            <tr><td><code>PerplexityBot</code><br />Perplexity</td><td>Faire apparaître les sites dans ses résultats</td></tr>
            <tr><td><code>Claude-SearchBot</code><br />Anthropic</td><td>Améliorer les résultats de recherche de Claude</td></tr>
            <tr><td><code>ClaudeBot</code><br />Anthropic</td><td>Entraîner les modèles</td></tr>
          </tbody>
        </table>
      </div>
      <p>Ouvrez le fichier <code>votre-site.fr/robots.txt</code>. Si vous voyez <code>Disallow: /</code> sous l&apos;un des robots de recherche, la porte est fermée. Voici un réglage qui autorise la recherche et refuse l&apos;entraînement :</p>
      <pre tabIndex={0}><code>{REGLAGE}</code></pre>
      <p>OpenAI et Perplexity annoncent environ 24 heures pour tenir compte d&apos;un changement. Refuser l&apos;entraînement reste votre choix, et les deux positions se défendent.</p>

      <h2>Pour Google, il n&apos;y a pas de réglage secret</h2>
      <p>Google l&apos;écrit dans sa documentation : ses réponses générées par IA ne demandent ni balise spéciale ni fichier particulier. La page doit être indexée et pouvoir s&apos;afficher avec un extrait dans les résultats habituels. Google précise aussi que le site doit être inclus dans ces fonctions depuis la Search Console : allez vérifier ce réglage.</p>
      <p>Vous lirez souvent qu&apos;il faut un fichier <code>llms.txt</code>. Google dit ne pas en tenir compte. J&apos;en publie un sur berlo.fr parce qu&apos;il ne coûte presque rien et que d&apos;autres outils peuvent le lire, mais je ne compte pas dessus.</p>

      <h2>Écrire des faits plutôt que des adjectifs</h2>
      <p>Une IA à qui l&apos;on demande « quel plombier intervient à Douai le samedi ? » cherche un métier, une ville et des horaires. Si votre page parle d&apos;une « équipe passionnée, à votre écoute », elle n&apos;a rien à citer.</p>
      <div className="defile" tabIndex={0} role="region" aria-label="Phrases floues et phrases que l'on peut citer">
        <table>
          <thead><tr><th scope="col">Phrase floue</th><th scope="col">Phrase que l&apos;on peut citer</th></tr></thead>
          <tbody>
            <tr><td>Des prestations de qualité à des prix compétitifs</td><td>Remplacement d&apos;un chauffe-eau à partir de [votre prix], pose comprise</td></tr>
            <tr><td>Nous intervenons dans toute la région</td><td>Interventions à Douai, Somain et Denain, du lundi au samedi</td></tr>
            <tr><td>Contactez-nous pour en savoir plus</td><td>Devis gratuit sous 48 heures, par téléphone ou par formulaire</td></tr>
          </tbody>
        </table>
      </div>
      <p>Ces phrases sont des exemples : n&apos;écrivez que ce que vous tenez chaque semaine. Donnez aussi une page à chaque service. Elle commence par la réponse, en deux phrases, puis elle détaille. Ce qui aide un client pressé aide aussi une machine.</p>

      <h2>Dire la même chose partout</h2>
      <p>Un assistant peut lire votre site, mais aussi votre fiche Google, un annuaire ou un article de presse. Votre nom, votre adresse, votre téléphone et votre activité doivent y être identiques. Une ancienne adresse oubliée quelque part suffit à semer le doute.</p>

      <h2>Le test à refaire chaque mois</h2>
      <ol>
        <li>Écrivez cinq questions que vos clients posent, avec votre ville : « Qui peut refaire une salle de bains à Douai ? »</li>
        <li>Posez-les à ChatGPT, Gemini et Perplexity, dans une conversation neuve, sans dire qui vous êtes.</li>
        <li>Notez les entreprises citées, et surtout les sites qui servent de source.</li>
        <li>Ouvrez ces sources : ce sont les pages où vous avez intérêt à figurer.</li>
        <li>Recommencez le mois suivant avec les mêmes questions.</li>
      </ol>
      <p>Les réponses changent d&apos;une fois à l&apos;autre. Un essai isolé ne prouve rien, c&apos;est la répétition qui montre une tendance.</p>

      <h2>Ce que je refuse de promettre</h2>
      <p>Si on vous vend une place garantie dans ChatGPT, demandez comment on contrôle la réponse. Personne ne le peut, moi compris. Je peux rendre votre entreprise facile à lire, vérifier chaque mois ce que les IA répondent et corriger ce qui manque.</p>
      <p>Laissez de côté les textes cachés et les pages copiées ville par ville : Google les range parmi les pratiques abusives. Mieux vaut trois pages utiles, comme celles que je propose à un <Link href="/sites/spa">spa</Link>, un <Link href="/sites/centre-de-beaute">centre de beauté</Link> ou un <Link href="/sites/artisan">artisan</Link>.</p>
    </>
  );
}
