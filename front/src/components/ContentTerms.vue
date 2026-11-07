<template>
  <div>
    <section class="terms__section">
      <div class="container">
        <p v-if="showTitle" class="terms__title">Conditions générales d'utilisation du site</p>
        <p class="subterms__subtitle">En vigueur au {{ date }}</p>
        <p>
          Les présentes conditions générales d'utilisation (dites « CGU ») ont pour objet
          l'encadrement juridique des modalités de mise à disposition du site et des services par
          <strong>{{ website }}</strong> et de définir les conditions d’accès et d’utilisation des
          services par « l'Utilisateur ».
        </p>
        <p class="p7 ft9">Les présentes CGU sont accessibles sur le site à la rubrique «CGU».</p>
        <p class="p9 ft8">
          Tout envoi de formulaire du site implique l'acceptation sans aucune réserve ni restriction
          des présentes CGU par l’utilisateur. Lors de l'envoi du formulaire sur le site, chaque
          utilisateur accepte expressément les présentes CGU en cochant la case précédant le texte
          suivant : «
          <span class="ft11">Je reconnais avoir lu et compris les CGU et je les accepte</span>».
        </p>
        <p class="p10 ft12">
          En cas de
          <span style="white-space: nowrap">non-acceptation</span> des CGU stipulées dans le présent
          contrat, l'Utilisateur se doit de renoncer à l'accès des services proposés par le site.
        </p>
        <p class="p11 ft14">
          <strong>{{ website }}</strong> se réserve le droit de modifier unilatéralement et à tout
          moment le contenu des présentes CGU.
        </p>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 1 : Mentions légales</p>
        <p class="p9 ft7">
          <span class="ft8">L'édition du site</span> {{ website }}
          <span class="ft8">est assurée par la Société</span> {{ companyName }}
          <span class="ft8">au capital de</span> {{ capitalAmount }}
          <span class="ft8">, immatriculée au RCS de</span> {{ companyCity }}
          <span class="ft8">sous le numéro</span> {{ companyRegistrationId }}
          <span class="ft8">dont le siège social est situé au</span>
          {{ companyAddress }},
          <img height="12" width="106" src="@/assets/phone.png" alt="phone" />, {{ companyEmail }}.
        </p>
        <p class="p7 ft9">
          N° de TVA intracommunautaire : <strong>{{ companyTaxId }}</strong>
        </p>
        <p class="p7 ft9">
          Le Directeur de la publication est
          <span class="ft10">{{ publicationAuthor }}.</span>
        </p>
        <p class="p16 ft12">
          L'hébergeur du site
          <strong>{{ website }}</strong> est la Société {{ companyName }}, au capital de
          {{ capitalAmount }}, immatriculée au RCS de <strong>{{ companyCity }}</strong> sous le
          numéro <strong>{{ companyRegistrationId }}</strong
          >, dont le siège social est situé au
          <span class="ft16"
            >{{ companyAddress }},
            <img height="12" width="106" src="@/assets/phone.png" alt="phone" />,
            {{ companyEmail }}.</span
          >
        </p>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 2 : Accès au site</p>
        <p class="p18 ft9">
          Le site
          <strong>{{ website }}</strong> permet à l'Utilisateur un accès gratuit au(x) service(s)
          suivant(s):
        </p>
        <ul>
          <li>- Demande de contact</li>
          <li>- Diagnostic d'un site internet</li>
        </ul>
        <p class="p8 ft12">
          Le site est accessible gratuitement en tout lieu à tout Utilisateur ayant un accès à
          Internet. Tous les frais supportés par l'Utilisateur pour accéder au service (matériel
          informatique, logiciels, connexion Internet, etc.) sont à sa charge.
        </p>
        <p class="p21 ft8">
          Tout événement dû à un cas de force majeure ayant pour conséquence un dysfonctionnement du
          site ou serveur et sous réserve de toute interruption ou modification en cas de
          maintenance, n'engage pas la responsabilité de
          <strong>{{ website }}.</strong> Dans ces cas, l’Utilisateur accepte ainsi ne pas tenir
          rigueur à l’éditeur de toute interruption ou suspension de service, même sans préavis.
        </p>
        <p class="p11 ft14">
          L'Utilisateur a la possibilité de contacter le site par messagerie électronique à
          l’adresse email de l’éditeur communiqué à l’ARTICLE 1.
        </p>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 3 : Données personnelles</p>
        <p class="p9 ft8">
          Le site assure à l'Utilisateur une collecte et un traitement d'informations personnelles
          dans le respect de la vie privée conformément à la loi
          <span style="white-space: nowrap">n°78-17</span> du 6 janvier 1978 relative à
          l'informatique, aux fichiers et aux libertés.
        </p>
        <p class="p11 ft12">
          En vertu de la loi Informatique et Libertés, en date du 6 janvier 1978, l'Utilisateur
          dispose d'un droit d'accès, de rectification, de suppression et d'opposition de ses
          données personnelles. L'Utilisateur exerce ce droit :
        </p>
        <ul>
          <li>- par mail à {{ companyEmail }}</li>
          <li>- par voie postale {{ companyAddress }}</li>
          <li>- via le formulaire de contact</li>
        </ul>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 4 : Propriété intellectuelle</p>
        <p class="p27 ft12">
          Les marques, logos, signes ainsi que tous les contenus du site (textes, images, son…) font
          l'objet d'une protection par le Code de la propriété intellectuelle et plus
          particulièrement par le droit d'auteur.
        </p>
        <p class="p22 ft12">
          L'Utilisateur doit solliciter l'autorisation préalable du site pour toute reproduction,
          publication, copie des différents contenus. Il s'engage à une utilisation des contenus du
          site dans un cadre strictement privé, toute utilisation à des fins commerciales et
          publicitaires est strictement interdite.
        </p>
        <p class="p21 ft12">
          Toute représentation totale ou partielle de ce site par quelque procédé que ce soit, sans
          l’autorisation expresse de l’exploitant du site Internet constituerait une contrefaçon
          sanctionnée par l’article L
          <span style="white-space: nowrap">335-2</span> et suivants du Code de la propriété
          intellectuelle.
        </p>
        <p class="p22 ft12">
          Il est rappelé conformément à l’article
          <span style="white-space: nowrap">L122-5</span> du Code de propriété intellectuelle que
          l’Utilisateur qui reproduit, copie ou publie le contenu protégé doit citer l’auteur et sa
          source.
        </p>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 5 : Responsabilité</p>
        <p class="p29 ft12">
          Les sources des informations diffusées sur le site
          <strong>{{ website }}</strong> sont réputées fiables mais le site ne garantit pas qu’il
          soit exempt de défauts, d’erreurs ou d’omissions.
        </p>
        <p class="p11 ft8">
          Les informations communiquées sont présentées à titre indicatif et général sans valeur
          contractuelle. Malgré des mises à jour régulières, le site
          <strong>{{ website }}</strong> ne peut être tenu responsable de la modification des
          dispositions administratives et juridiques survenant après la publication. De même, le
          site ne peut être tenue responsable de l’utilisation et de l’interprétation de
          l’information contenue dans ce site.
        </p>
        <p class="p11 ft12">
          Le site
          <strong>{{ website }}</strong> ne peut être tenu pour responsable d’éventuels virus qui
          pourraient infecter l’ordinateur ou tout matériel informatique de l’Internaute, suite à
          une utilisation, à l’accès, ou au téléchargement provenant de ce site.
        </p>
        <p class="p21 ft14">
          La responsabilité du site ne peut être engagée en cas de force majeure ou du fait
          imprévisible et insurmontable d'un tiers.
        </p>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 6 : Liens hypertextes</p>
        <p class="p27 ft12">
          Des liens hypertextes peuvent être présents sur le site. L’Utilisateur est informé qu’en
          cliquant sur ces liens, il sortira du site
          <strong>{{ website }}</strong>
          <span class="ft23">.</span> Ce dernier n’a pas de contrôle sur les pages web sur
          lesquelles aboutissent ces liens et ne saurait, en aucun cas, être responsable de leur
          contenu.
        </p>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 7 : Cookies</p>
        <p class="p29 ft14">
          L’Utilisateur est informé que lors de ses visites sur le site, aucun cookie ne sera
          installé sur son logiciel de navigation.
        </p>
      </div>
    </section>
    <section class="terms__section">
      <div class="container">
        <p class="terms__subtitle is-4">ARTICLE 8: Droit applicable et juridiction compétente</p>
        <p class="p29 ft12">
          La législation française s'applique au présent contrat. En cas d'absence de résolution
          amiable d'un litige né entre les parties, les tribunaux français seront seuls compétents
          pour en connaître.
        </p>
        <p class="p34 ft28">
          Pour toute question relative à l’application des présentes CGU, vous pouvez joindre
          l’éditeur aux coordonnées inscrites à l’ARTICLE 1.
        </p>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  showTitle?: boolean
}>()

const date = '4 septembre 2020'
const website = 'blackdigital.fr'
const companyName = 'Black Digital SAS'
const capitalAmount = '10 000€'
const companyCity = 'Paris'
const companyRegistrationId = '888 883 345'
const companyTaxId = 'FR58888883345'
const companyAddress = '39 rue Henri Heine, 75016 Paris'
const companyEmail = 'contact@blackdigital.fr'
const publicationAuthor = 'Alban Kazandjian'

// https://www.doubs.cci.fr/sites/default/files/doubs/Dev_votre_entrep/commerce/numerique/cles-num-2016/07-Modele-CGU.pdf
</script>

<style lang="scss" scoped>
.terms {
  &__section {
    margin-bottom: $spacing-32;
  }

  &__title {
    @include font-header;
  }

  &__subtitle {
    @include font-subheader;
  }
}
</style>
