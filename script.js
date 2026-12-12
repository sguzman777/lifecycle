/* Stores the historical inforation for all 10 phases */
const phases = [

  // simons Monument
  [
    "proposed",
    "Proposed",

    `Date proposed: Late 1883, shortly after Sims's death.

  Proposed by: His medical colleagues and former patients.

  Organizing institution: The Medical Record, a medical journal.

  Date unveiled: October 20, 1894, in Bryant Park.`
  ],

  [
    "funded",
    "Funded",

    `Who funded it: Individual donors, primarily physicians and other medical professionals.

  Who organized fundraising: The Medical Record and a memorial committee.

  How was it funded: Through voluntary subscriptions and donations collected across the United States and internationally.

  How much did it cost: The statue's granite pedestal reportedly cost $5,000. This was the pedestal cost, not necessarily the total project cost.`
  ],

  [
    "created",
    "Created",

    `Artist/sculptor: Ferdinand von Miller II.

  Date created/cast: 1892, in Munich, Germany.

  Date publicly unveiled: October 20, 1894, in Bryant Park, Manhattan.

  Pedestal architect: Aymar Embury II, who designed the pedestal separately from the sculpture.`
  ],

  [
    "celebrated",
    "Celebrated",

    `The medical community: Physicians and medical professionals supported Sims's reputation as a pioneer in gynecology. Nearly 1,000 medical professionals contributed to the original fundraising campaign for his statue.

  The statue's original memorial organizers: The Medical Record and the Sims memorial committee promoted the creation of a public monument in his honor, reflecting the medical profession's recognition of his work.

  Medical institutions: The New York Academy of Medicine historically recognized Sims's contributions to medicine, including inviting him to lecture.

  Public authorities who permitted its installation: The statue was installed in public space with municipal approval. This demonstrates institutional acceptance of the memorial, although approval alone does not establish that every city official supported Sims personally.`
  ],

  [
    "contested",
    "Contested",

    `Viola Plummer and East Harlem Preservation: Activist Viola Plummer helped bring renewed attention to Sims's legacy in 2006. East Harlem Preservation subsequently advocated for the statue's removal, arguing that it was inappropriate to honor Sims in the neighborhood.

  Black Youth Project 100 (BYP100): The activist organization participated in protests calling for the statue's removal, challenging the public celebration of Sims's medical legacy at the expense of the enslaved women he experimented on.

  Elected officials: NYC Council Speaker Melissa Mark-Viverito, U.S. Representative Adriano Espaillat, and other elected officials publicly demanded the statue's removal in August 2017. City Council members Robert Cornegy and Mark Levine also supported removing it.

  Community Board 11 and East Harlem residents: Community Board 11 and local residents opposed keeping the statue, including rejecting a proposal to address the controversy simply by adding a contextual plaque. Their position emphasized that the monument itself continued to honor Sims.

  A broader community coalition: El Museo del Barrio, the New York Academy of Medicine, and other cultural and community organizations later participated in efforts to develop a replacement artwork that addressed racism and inequities in reproductive health.`
  ],

  [
    "renamed",
    "Renamed",

    `Was it renamed: No.

  The J. Marion Sims monument was never officially renamed. Despite growing controversy surrounding Sims's medical experiments on enslaved Black women, the statue retained its original name until its removal in 2018.`
  ],

  [
    "removed",
    "Removed",

    `Date removed: April 17, 2018.

  Reason for removal: Years of community advocacy and New York City's review of controversial public monuments.

  Decision-makers: Mayor Bill de Blasio and the NYC Public Design Commission.

  New location: Green-Wood Cemetery, Brooklyn.`
  ],

  [
    "destroyed",
    "Destroyed",

    `Was it destroyed: No.

  The J. Marion Sims monument was not destroyed. Following its removal from East Harlem on April 17, 2018, the statue was relocated to Green-Wood Cemetery in Brooklyn.

  Although the monument was removed from public display in East Harlem, the physical sculpture was preserved.`
  ],
  [
    "reinterpreted",
    "Reinterpreted",

    `Artist: Vinnie Bagwell.

  Date selected: October 2019.

  New monument: Victory Beyond Sims, an approved 18-foot bronze design featuring a winged angel holding an eternal flame and the Staff of Asclepius, with bas-reliefs honoring enslaved Black women, including Anarcha, Lucy, and Betsey.

  Purpose: To create a new monument that reframes the site's history and recognizes the experiences and contributions of women of color.

  Approach: Replace the singular celebration of Sims with a new artistic narrative emphasizing healing, equity, and historical reckoning.`
  ],

  [
    "forgotten",
    "Forgotten",

    `Forgotten?: Partially / contested.

  Why?: The statue's original commemorative narrative largely omitted the experiences of the enslaved women on whom Sims experimented. The statue's removal also took his image out of a prominent public location.

  Was history erased?: No. Public debate, news coverage, historical research, and the Beyond Sims initiative kept the history in public discussion.

  What remains uncertain?: How much the general public knows about Sims, the women he experimented on, and the statue's history today.`
  ],
];

/* Stores the information for each monument */
const monuments = {
  // Gay Liberation Monument
  "gay-liberation": {
    image: "image/gay-liberation.jpeg",
    phases: [
      [
        "proposed",
        "Proposed",

        `Date proposed: 1979.

    Proposed by: Bruce Voeller and Peter Putnam.

    Bruce Voeller: An LGBTQ+ rights activist and co-founder of the National Gay Task Force, who proposed establishing a permanent monument dedicated to the gay and lesbian rights movement.

    Peter Putnam: A philanthropist and trustee of the Mildred Andrews Fund who helped commission the sculpture after being approached by Voeller.

    Why was it proposed?

    The monument was proposed to commemorate the gay and lesbian rights movement, coinciding with the tenth anniversary of the Stonewall uprising.`
      ],
      [
        "funded",
        "Funded",

        `Who funded the monument?

        • Primary funder: The Mildred Andrews Fund, through philanthropist and trustee Peter Putnam.

        • Funding type: Private philanthropic funding.

        • Commission amount: $60,000.

        • Recipient: Sculptor George Segal.

        • Ownership: Donated to the City of New York.

        What were the funding requirements?

        • Representation: The foundation required the sculpture to communicate affection between same-sex couples and provide equal representation of men and women.

        • Financial distinction: The $60,000 commission amount should not be confused with the total cost of installation and subsequent maintenance.`
      ],
      [
        "created",
        "Created",
        `Artist/sculptor: George Segal.

        Date created: 1980.

        Date officially dedicated: June 23, 1992.

        Why was it created?

        • Commemoration: To commemorate the Stonewall uprising and recognize the struggle for gay and lesbian civil rights.

        • Artistic intention: Rather than depicting the uprising itself, Segal represented the freedom of same-sex couples to express affection openly in public without fear of discrimination.

        Why was its installation delayed?

        • Installation delay: The sculpture was completed twelve years before its permanent installation in New York because of public opposition and renovations to Christopher Park.`
      ],
      [
        "celebrated",
        "Celebrated",
        `Who celebrated and supported the monument?

        • Bruce Voeller: Advocated for permanent recognition of gay and lesbian history.

        • National Gay Task Force: Supported public recognition of the gay liberation movement.

        • Peter Putnam and the Mildred Andrews Fund: Commissioned and financially supported the artwork.

        • George Segal: Used public art to communicate empathy and acceptance.

        • Mayor David Dinkins: Participated in the official unveiling in 1992.

        • Parks Commissioner Betsy Gotbaum: Helped officially dedicate the monument.

        • LGBTQ+ community members: Recognized its significance in making same-sex relationships visible in public spaces.

        Why was it celebrated?

        • Public remembrance: The monument became a significant site of remembrance and a destination for visitors interested in LGBTQ+ history.

        • Community perspectives: However, support for the monument has never been universal within the LGBTQ+ community.`
      ],
      [
        "contested",
        "Contested",
        `The monument experienced two distinct forms of opposition: opposition to the public representation of homosexuality and criticism of how LGBTQ+ history was represented.

        Who contested the monument?

        • Some Greenwich Village residents: Objected to the proposed installation in their neighborhood.

        • Opponents of LGBTQ+ visibility: Resisted the public recognition of same-sex relationships.

        • Black and transgender activists: Criticized the lack of representation of transgender people and people of color.

        • Queer activists and scholars: Questioned its conventional portrayal of same-sex relationships and exclusion of more radical aspects of Stonewall's history.

        • Miss Major Griffin-Gracy: Criticized the lack of Black representation in the monument commemorating Stonewall.

        How did the opposition evolve?

        • Initial opposition: Although the monument received the necessary approvals by 1982, public opposition contributed to its delayed installation.

        • Later criticism: Focused more heavily on racial representation, gender identity, and the historical accuracy of public commemoration.

        Scholarly interpretation: Margo Hobbs Thompson's article, "Clones for a Queer Nation: George Segal's Gay Liberation and Temporality," examines how changing social and political circumstances influence the interpretation of the monument.`
      ],
      [
        "renamed",
        "Renamed",
        `Was it renamed: No.

        The sculpture retains its original title, Gay Liberation.

        In 2016, Christopher Park became part of the Stonewall National Monument. This designation changed the institutional and historical context surrounding the sculpture but did not rename the artwork itself.`
      ],
      [
        "removed",
        "Removed",
        `Was it removed: No.

        However, the sculpture experienced temporary relocation before its official installation in New York.

        Timeline of relocation and installation:

        1980 — Completed: The sculpture was created for Christopher Park, but its installation was delayed.

        1986 — Temporarily installed in Wisconsin: The New York casting was displayed in Orton Park in Madison, Wisconsin.

        1991 — Returned to New York: The sculpture returned after approximately five years in Madison.

        1992 — Permanently installed: Officially dedicated in Christopher Park.

        2016 — National recognition: Became part of the Stonewall National Monument.

        Important distinction: The sculpture's temporary relocation occurred before its permanent installation and should not be considered removal from its intended commemorative site.`
      ],
      [
        "destroyed",
        "Destroyed",
        `Was it destroyed: No. However, it has been vandalized and temporarily altered.

        Timeline of vandalism and artistic intervention:

        1984: The second casting at Stanford University was attacked with a hammer and later repaired.

        1986–1991: The New York casting experienced vandalism during its temporary exhibition in Madison, Wisconsin.

        2015: Anonymous activists painted two of the figures brown and added wigs and clothing to draw attention to the underrepresentation of Black and Latina transgender women in Stonewall's commemoration.

        What happened to the monument?

        The New York sculpture remains intact. The 2015 intervention is particularly significant because its purpose was to challenge the monument's historical narrative rather than oppose LGBTQ+ commemoration.`
      ],
      [
        "reinterpreted",
        "Reinterpreted",
        `Was it reinterpreted: Yes. Its meaning has evolved alongside changing understandings of LGBTQ+ history and representation.

        How has its meaning changed over time?

        1979–1980: A statement advocating for acceptance, equality, and the public visibility of same-sex relationships.

        1992: Acquired additional significance as a space of remembrance during the AIDS epidemic.

        2015: Became a focus of criticism concerning racial exclusion and transgender representation.

        2016: Received national historical recognition as part of the Stonewall National Monument.

        2021: The installation of A Love Letter to Marsha nearby offered an alternative, community-led approach to commemorating LGBTQ+ history.

        How has its public perception shifted?

        The monument has shifted from being considered controversial for representing homosexuality to being questioned for representing too narrow a portion of the LGBTQ+ community.

        This demonstrates how a monument intended to recognize a historically marginalized community can itself become contested for overlooking other marginalized identities.`
      ],
      [
        "forgotten",
        "Forgotten",
        `Was it forgotten: No.

        The sculpture remains a prominent feature of Christopher Park and the Stonewall National Monument. It continues to serve as a site of remembrance, education, activism, and public engagement.

        However, scholars and activists have questioned whether the monument contributes to the historical neglect of Black and transgender participants in the Stonewall uprising.

        Important distinction: There is a difference between a monument being forgotten and a monument contributing to the forgetting of certain histories.`
      ]
    ]
  },

  // j.simms Monument
  sims: {
    image: "image/sims.jpeg",
    phases: phases
  },

  roosevelt: {
    image: "image/Roosevelt.jpeg",
    phases: [

      // teddy rosevelt Monument
      [
        "proposed",
        "Proposed",

        `Date proposed: 1919, following Theodore Roosevelt's death.

      Proposed by: Henry Fairfield Osborn, president of the American Museum of Natural History.

      Purpose: To honor Roosevelt's legacy as a naturalist, explorer, and conservationist.

      Organizing institution: The New York State Legislature established the Roosevelt Memorial Commission in 1920 to advance the project.

      Artists commissioned: Architect John Russell Pope was selected to design the memorial, and sculptor James Earle Fraser was commissioned to create the equestrian statue.`
      ],

      [
        "funded",
        "Funded",

        `Who commissioned it: The Theodore Roosevelt statue was commissioned as part of the New York State Roosevelt Memorial.

      Organizing institution: The New York State Roosevelt Memorial Commission.

      Historical documentation: The American Museum of Natural History provides records of the commissioning process.`
      ],

      [
        "created",
        "Created",

        `Artist/sculptor: James Earle Fraser.

      Date created: 1939.

      Date publicly unveiled: October 27, 1940, outside the American Museum of Natural History (AMNH) in New York City.

      Statue description: Roosevelt is depicted on horseback, flanked by two figures representing an Indigenous American and an African man.

      Larger memorial: The statue was part of the New York State memorial to Roosevelt, which also included the museum's façade and Theodore Roosevelt Memorial Hall.`
      ],

      [
        "celebrated",
        "Celebrated",

        `Henry Fairfield Osborn: President of the American Museum of Natural History (1908–1933) and chair of the New York State Roosevelt Memorial Commission. He advocated for the memorial because of Roosevelt's ties to the museum and his interest in natural history and science.

      New York State officials and the Roosevelt Memorial Commission: Established the commission in 1920 and advanced the memorial to honor Roosevelt as a naturalist, explorer, and author.

      The American Museum of Natural History: Historically celebrated Roosevelt's contributions to natural history, exploration, and conservation. Although the museum requested the statue's removal in 2020, it continues to interpret Roosevelt's legacy through its memorial spaces.

      Conservation advocates and historians: Recognize Roosevelt's conservation legacy, including his expansion of protected lands. Historian Douglas Brinkley has emphasized his contributions to American conservation history.`
      ],


      [
        "contested",
        "Contested",

        `.    Decolonize This Place: Organized the October 2016 Anti-Columbus Day Tour and protest at the American Museum of Natural History. Protesters covered the statue with material and challenged the museum's colonial narratives and representations of Indigenous and African people.

      Indigenous activists and organizations: Activists, including Janice Kekahbah of the National Indian Youth Council, challenged the statue's portrayal of Indigenous people as subordinate to Roosevelt and connected its imagery to settler colonialism.

      Monument Removal Brigade: Splashed red paint on the statue's base in October 2017, describing the action as public-art criticism and calling for removal because of the monument's racial hierarchy and colonial imagery.

      Artists and scholars: Andrew Ross, Mabel O. Wilson, and other critics challenged the statue's racial hierarchy. More than 120 artists and scholars signed a 2017 open letter calling for the removal of racist monuments in New York City.`
      ],

      [
        "renamed",
        "Renamed",
        `Was it renamed: No.

      The Theodore Roosevelt equestrian statue was never officially renamed. Despite growing controversy surrounding its representation of Indigenous and African people, the monument retained its original name until its removal from the American Museum of Natural History in 2022.`
      ],

      [
        "removed",
        "Removed",

        `Was it removed: Yes.

    Date removed: January 2022.

    Original location: Outside the American Museum of Natural History (AMNH) in New York City.`
      ],

      [
        "destroyed",
        "Destroyed",

        `Was it destroyed: No.

   What happened to it: The Theodore Roosevelt statue was removed from the American Museum of Natural History in January 2022 but was not destroyed.

   Relocation arrangement: The statue was designated for relocation under a long-term loan agreement with the Theodore Roosevelt Presidential Library in North Dakota.`
      ],

      [
        "reinterpreted",
        "Reinterpreted",

        `Was it reinterpreted: Yes, through a different representation of Roosevelt inside the museum.

    Alternative sculpture: A bronze sculpture in the Theodore Roosevelt Memorial Hall depicts Roosevelt sitting casually on a bench, with an empty space inviting visitors to sit beside him.

    Difference in representation: The original equestrian statue, designed by James Earle Fraser, presents Roosevelt as a larger-than-life figure on horseback, elevated above two accompanying figures. In contrast, the seated sculpture portrays Roosevelt as a more approachable, human figure.`
      ],

      [
        "forgotten",
        "Forgotten",

        `Was it forgotten: No.

       Why not: The Theodore Roosevelt statue continues to be remembered through historical research, public protests, museum interpretation, and discussions surrounding its removal.

       What remains: Although the statue was removed from its prominent public location in 2022, its history continues to raise questions about racial representation, colonialism, and who should be commemorated in public spaces.`
      ]
    ]
  },

  // Christopher Columbus Monument
  columbus: {
    image: "image/Columbus.jpeg",
    phases: [
      [
        "proposed",
        "Proposed",

        `Date proposed: 1889.

        Proposed by: Carlo Barsotti.

        Date unveiled: October 12, 1892.

        Purpose: To commemorate Christopher Columbus and celebrate Italian American identity and contributions in New York City.`
      ],

      [
        "funded",
        "Funded",

        `Primary funders: Italian American immigrants and community members in the United States.

        Fundraising organizer: Carlo Barsotti, publisher of Il Progresso Italo-Americano.

        Additional contributor: The Italian government.

        Fundraising method: Public subscriptions and donations collected through the newspaper's campaign.

        Community contribution: Italian American volunteers also provided labor to help prepare the monument's site.

        Date dedicated: October 12, 1892.`
      ],
      [
        "created",
        "Created",

        `Sculptor: Gaetano Russo, a Sicilian-born sculptor who designed the monument in Italy.

        Organized by: Carlo Barsotti, publisher of Il Progresso Italo-Americano.

        Date unveiled: October 12, 1892.

        Location: Columbus Circle, southwest corner of Central Park, Manhattan.

        Why was it created?

        1. Commemoration: To mark the 400th anniversary of Columbus's 1492 voyage to the Americas.

        2. Italian American identity: To celebrate Italian American heritage and assert the community's belonging in NYC during a period of discrimination.

        Historical significance: While the monument celebrated Italian American identity and civic inclusion, its heroic depiction of Columbus also reflected narratives that minimized the violence and consequences of European colonization for Indigenous peoples.`
      ],
      [
        "celebrated",
        "Celebrated",

        `Who celebrates and supports the monument?

        • Italian American community: Celebrates the monument as a symbol of heritage, pride, and belonging since its 1892 dedication.

        • National Italian American Foundation (NIAF): Defended the statue in 2017–2018, emphasizing Italian American history and the struggle for acceptance.

        • Columbus Heritage Coalition: Advocates for preserving the statue and maintaining Columbus Day traditions.

        • Public officials: Governor Andrew Cuomo supported keeping the statue in 2017–2018. Mayor Bill de Blasio's advisory commission recommended retaining it.

        Why is it celebrated?

        • Italian American identity: Represents cultural heritage and the struggle for social acceptance.

        • Civic belonging: Recognizes Italian Americans' contributions to New York City.

        • Columbus Day: Symbolizes the holiday and its cultural celebrations.`
      ],
      [
        "contested",
        "Contested",

        `Who contested the monument?

        • Indigenous rights activists and allies: Opposed honoring Columbus because of the violence, enslavement, and dispossession of Indigenous peoples associated with European colonization.

        • Decolonize This Place: Anti-colonial organizers challenged Columbus Day celebrations and advocated for greater recognition of Indigenous histories in public spaces.

        • Scholars and historians: Tom Angotti, an Italian American professor at Hunter College, argued that NYC should instead honor Italian Americans who fought for equality.

        • Artists and scholars: In 2017, more than 120 artists and scholars, including Claire Bishop, Lucy Lippard, and Hal Foster, signed a letter calling for the statue's removal.

        Why was it contested?

        • Colonial legacy: Critics argued that celebrating Columbus overlooked the violence and consequences of European colonization.

        • Public representation: Opponents questioned whose histories were being honored and whose experiences were being excluded.

        What happened after the protests?

        • January 2018 decision: Mayor Bill de Blasio's Mayoral Advisory Commission recommended keeping the monument in place while encouraging further public interpretation and dialogue. The statue was not removed.`
      ],
      [
        "renamed",
        "Renamed",

        `Was it renamed: No.

        The Christopher Columbus monument has not been officially renamed. Despite ongoing debates about its appropriateness, the statue retains its original name.`
      ],
      [
        "removed",
        "Removed",

        `Was it removed: No.

        The Christopher Columbus monument remains in its original location at Columbus Circle in Manhattan. While there have been calls for its removal, it has not been taken down.`
      ],
      [
        "destroyed",
        "Destroyed",

        `Was it destroyed: No.

        The Christopher Columbus monument has not been destroyed. It continues to stand in its original location at Columbus Circle.`
      ],
      [
        "reinterpreted",
        "Reinterpreted",

        `Was it reinterpreted: Proposals were made, but the monument itself was not physically altered.

        • Historical context: Mayor Bill de Blasio proposed adding interpretive texts explaining both Columbus's accomplishments and the harmful consequences of his legacy.

        • Historical accuracy: Supporters of reinterpretation advocated for a more complete understanding of Columbus and the effects of European colonization on Indigenous peoples.

        • Indigenous Peoples monument: NYC commissioned a separate monument intended to recognize Indigenous histories and serve as a counter-commemoration.

        • Status as of 2018: The city had not determined an exact location for the proposed Indigenous Peoples monument.

        • Status as of 2020: The provided research reported no further news about its installation.`
      ],
      [
        "forgotten",
        "Forgotten",

        `Was it forgotten: No.

        Why not: The Christopher Columbus monument continues to be remembered and debated through public discourse, historical research, and ongoing discussions about its appropriateness in contemporary society.

        What remains: The statue remains a focal point for discussions about Italian American heritage, colonial legacies, and the representation of historical figures in public spaces.`
      ]
    ]
  },

  // Marsha Monument
  marsha: {
    image: "image/Marsha.jpeg",
    phases: [
      [
        "proposed",
        "Proposed",

        `When was it first proposed?

        • 1980s: Activist Randy Wicker circulated petitions calling for a memorial honoring Marsha P. Johnson in the West Village.

        • 2019: New York City announced plans for an official monument honoring Marsha P. Johnson and fellow transgender activist Sylvia Rivera.

        • Project delays: The city's proposed monument stalled, despite decades of community advocacy.

        • Community-led response: Transgender activists organized their own memorial rather than continuing to wait for the city.

        Why was it proposed?

        • To honor Marsha P. Johnson's legacy and recognize transgender activism and LGBTQ+ history in New York City's public spaces.`
      ],

      [
        "funded",
        "Funded",

        `Who funded the monument?

        • Primary funding: Sculptor Jesse Pallotta reported using $6,000 of his own money to create the bust.

        • Community-led project: The monument was organized independently by transgender activists and artists rather than commissioned by New York City.

        • Project organizers: Activist Eli Erlick, sculptor Jesse Pallotta, and fellow community organizers collaborated to create and install the memorial.

        • City involvement: NYC Parks did not initially authorize or commission the installation.

        • Fundraising method: The available reporting does not establish a formal public fundraising campaign for this sculpture.`
      ],
      [
        "created",
        "Created",

        `When was it created?

        • Date created: 2021.

        • Date installed: August 24, 2021, on what would have been Marsha P. Johnson's 76th birthday.

        • Artist: Jesse Pallotta.

        • Materials: Bronze bust on a pedestal, designed with holes to hold flowers.

        • Original location: Christopher Park, across from the Stonewall Inn in Manhattan.

        Why was it created?

        • LGBTQ+ recognition: To honor Marsha P. Johnson's contributions to LGBTQ+ activism and history.

        • Transgender representation: To address the lack of public monuments recognizing transgender people, particularly Black transgender women.

        • Community response: The installation expressed frustration with delays in NYC's promised official monument project.`
      ],
      [
        "celebrated",
        "Celebrated",

        `Who celebrated and supported the monument?

        • Transgender activists and LGBTQ+ community: Supported the community-led installation as a way to honor Marsha P. Johnson's legacy.

        • Eli Erlick and project organizers: Advocated for greater transgender representation in public monuments.

        • LGBT Community Center: Hosted the sculpture in 2022, providing another space for the community to engage with it.

        How was it celebrated?

        • Community participation: Visitors were invited to place flowers in the sculpture's hair and around its pedestal.

        • Public tribute: The monument became a place to recognize Johnson's contributions to LGBTQ+ activism.

        Why was it celebrated?

        • Transgender visibility: The sculpture represented the importance of recognizing transgender history in public spaces.

        • Community recognition: It celebrated Johnson's legacy while highlighting the need for more inclusive public memorials.`
      ],
      [
        "contested",
        "Contested",

        `Was the monument contested?

        • Direct opposition: No well-documented organized opposition specifically targeting A Love Letter to Marsha has been identified.

        • Unauthorized installation: The sculpture was installed without official city approval, placing it outside the traditional public-art commissioning process.

        What was the broader controversy?

        • Delayed city memorial: The project responded to delays in NYC's promised monument honoring Marsha P. Johnson and Sylvia Rivera.

        • Public representation: Activists questioned why transgender people, particularly transgender people of color, remained underrepresented in public monuments.

        • Gay Liberation sculpture: Some community members criticized George Segal's existing monument for not adequately representing transgender people of color central to Stonewall's history.

        • Institutional decision-making: The project raised questions about who has the authority to decide which histories are commemorated in public spaces.`
      ],
      [
        "renamed",
        "Renamed",

        `Was it renamed: No.

        • Original title: A Love Letter to Marsha.

        • Official status: The sculpture has not been renamed and continues to be recognized by its original title.

        • Meaning behind the title: The name reflects the affection, care, and admiration Marsha P. Johnson inspired among friends and community members.`

      ],
      [
        "removed",
        "Removed",

        `Was the monument removed: Yes.

        • Original installation: The bust was installed in Christopher Park in August 2021.

        • Temporary permission: The sculpture later received temporary permission to remain in the park.

        • Removal: The bust was moved from Christopher Park in 2022.

        • New location: Beginning in May 2022, the sculpture was displayed at the LGBT Community Center in New York City.

        What happened afterward?

        • Continued recognition: Although removed from its original location, the sculpture continued to honor Marsha P. Johnson and her contributions to LGBTQ+ history.`
      ],
      [
        "destroyed",
        "Destroyed",

        `Was the monument destroyed? No.

        • Preservation: The sculpture was relocated rather than destroyed.

        • New location: The bust was preserved and exhibited at the LGBT Community Center beginning in May 2022.

        • Community engagement: Visitors could continue interacting with the sculpture and leaving flowers.

        What happened afterward?

        • Relocation, not destruction: Its removal from Christopher Park should be understood as a relocation rather than the loss of the artwork.

        • Separate city project: This sculpture is different from NYC's proposed permanent monument honoring Marsha P. Johnson and Sylvia Rivera.

        • Official plans: In 2024, NYC announced its intention to revive the separate city monument project, with further plans to follow.`
      ],
      [
        "reinterpreted",
        "Reinterpreted",

        `How has the monument's meaning changed?

        • Community-led intervention (2021): Its unauthorized installation challenged delays and barriers surrounding official public commemoration.

        • Public tribute in Christopher Park (2021): Located near the Stonewall Inn, the sculpture connected Marsha P. Johnson's legacy to LGBTQ+ resistance and activism.

        • Community and cultural memorial (2022 onward): Its relocation to the LGBT Community Center provided a setting for education, gathering, and reflection.

        What remained the same?

        • Honoring Johnson's legacy: Despite its relocation, the sculpture continued to recognize Marsha P. Johnson's contributions to LGBTQ+ history.

        • Black transgender representation: The monument continued to affirm the importance of recognizing Black transgender history in public and cultural spaces.`
      ],
      [
        "forgotten",
        "Forgotten",

        `Was the monument forgotten? No.

        • Continued recognition: There is no clear evidence that A Love Letter to Marsha was forgotten.

        • Change in visibility: Its relocation removed the sculpture from its highly visible public setting across from the Stonewall Inn.

        • Community engagement: The sculpture continued to be exhibited at the LGBT Community Center, where it remained connected to educational and cultural programming.

        What does its relocation represent?

        • Changing context: Moving the sculpture from Christopher Park to the LGBT Community Center changed how and where visitors encountered it.

        • Preservation of memory: Its relocation represents a change in public visibility rather than evidence that Marsha P. Johnson's legacy or the sculpture was forgotten.`
      ]
    ]
  },

  // AIDS Memorial Monument
  "aids-memorial": {
    image: "image/aids-memorial.jpeg",
    phases: [
      [
        "proposed",
        "Proposed",

        `Date proposed: 2011.

        Proposed by: Christopher Tepper and Paul Kelterborn.

        The two urban planners launched a grassroots advocacy campaign following the closure of St. Vincent's Hospital in 2010.

        Why was it proposed?

        They recognized that despite the devastating impact of AIDS on New York City, there was no large, highly visible public memorial adequately acknowledging the scale of the epidemic.

        Their campaign brought together community members, AIDS activists, preservationists, architects, and government officials to establish a permanent memorial.`
      ],
      [
        "funded",
        "Funded",

        `Funding type: A combination of public funding, private donations, and grassroots fundraising.

        Who funded the monument?

        • New York City and State: Approximately $4 million combined.

        • Manhattan Borough President Scott Stringer: $1 million pledged in 2013, included in the public funding total.

        • Arcus Foundation: $250,000.

        • Broadway Cares/Equity Fights AIDS: $105,000.

        • Rudin family: Park development and construction management.

        • Other private donors and artists: Donations, benefit events, and fundraising through artwork.

        The memorial's funding model demonstrates how grassroots initiatives can gain institutional and financial support to become permanent public monuments.`
      ],
      [
        "created",
        "Created",

        `Date created: 2016.

        Date officially dedicated: December 1, 2016.

        Studio a+i — Architectural design: An 18-foot triangular steel canopy shelters a granite fountain and seating area.

        Jenny Holzer — Text installation: Selected and arranged passages from Walt Whitman's Song of Myself (1855), engraved into the granite pavement.

        Design competition: Nearly 500 proposals were submitted during the international design competition launched in 2011, with Studio a+i selected in 2012.

        Why was it created?

        • Commemorate New Yorkers who died of AIDS-related illnesses.

        • Recognize the contributions of activists, caregivers, and medical professionals.

        • Preserve the history associated with St. Vincent's Hospital.

        • Educate future generations about the epidemic.

        • Encourage continued HIV/AIDS advocacy.`
      ],
      [
        "celebrated",
        "Celebrated",

        `Who celebrated and supported the monument?

        • Christopher Tepper and Paul Kelterborn: Initiated the memorial campaign.

        • AIDS survivors and affected families: Supported a permanent space for mourning and remembrance.

        • ACT UP: Uses the memorial as a platform for continued activism.

        • Housing Works: Supports HIV/AIDS advocacy and community programming.

        • End AIDS NY 2020 Coalition: Co-hosted the official dedication.

        • Mayor Bill de Blasio: Participated in the 2016 dedication.

        • Corey Johnson: Supported public recognition and HIV/AIDS advocacy.

        • Billy Porter: Hosted the public dedication ceremony.

        • NYC AIDS Memorial Board of Directors: Oversees fundraising, preservation, and programming.

        Public celebration: More than 1,000 people attended the official dedication on World AIDS Day, December 1, 2016, including community members, activists, artists, and government officials.`
      ],
      [
        "contested",
        "Contested",

        `The memorial has experienced criticism concerning its design, physical footprint, historical representation, and relationship to urban redevelopment. However, the research does not establish a widespread movement demanding its removal.

        Who contested the monument?

        • Manhattan Community Board 2: Supported an AIDS memorial but requested further community consultation and consideration of the hospital's broader history.

        • Property developers and project organizers: Negotiations over the available space resulted in revisions to the original design.

        • Critics of urban redevelopment: Questioned the relationship between preserving AIDS history and replacing St. Vincent's Hospital with luxury housing.

        • Art and memorial critics: Questioned whether the design adequately communicates the political struggles associated with the epidemic.

        • Scholars studying AIDS memorials: Challenged the description of the memorial as NYC's first, given the existence of earlier commemorative sites.

        Scholarly interpretation: The photo essay "AIDS Memorials from Obituaries to Artworks" challenges the promotion of the St. Vincent's Triangle memorial as the city's first AIDS memorial, drawing attention to an earlier memorial established in Hudson River Park in 2008.

        Important distinction: The creation of a new, highly visible monument can overshadow older, less visible forms of public remembrance.`
      ],
      [
        "renamed",
        "Renamed",

        `Was it renamed: No.

        The monument continues to be known as the New York City AIDS Memorial.

        However, the surrounding park was officially designated the New York City AIDS Memorial Park at St. Vincent's Triangle.

        This represents the formal dedication of the surrounding public space, rather than the renaming of the monument itself.`
      ],
      [
        "removed",
        "Removed",

        `Was it removed: No.

        The memorial remains at its original location at St. Vincent's Triangle.

        In 2017, ownership of the park and memorial was transferred to the New York City Department of Parks and Recreation. This was a change in institutional stewardship, not a physical relocation.`
      ],
      [
        "destroyed",
        "Destroyed",

        `Was it destroyed: No.

        The memorial remains intact and continues to be maintained through a public-private partnership.

        However, the former St. Vincent's Hospital closed in 2010, and its site underwent redevelopment.

        Important distinction: The memorial was created partly to preserve the historical memory associated with a place that no longer exists in its original form.`
      ],
      [
        "reinterpreted",
        "Reinterpreted",

        `Was it reinterpreted: Yes. The memorial has expanded its function from a permanent place of mourning into an active space for education, artistic expression, and contemporary advocacy.

        How has its meaning evolved?

        2016 — Commemoration: Established a permanent public space recognizing lives lost during the epidemic.

        2018 — #LightTheFight: Jenny Holzer extended the memorial's message beyond its physical location through mobile text-based artworks.

        2020 — Community remembrance: Became a gathering place to commemorate the life and legacy of AIDS activist Larry Kramer.

        2022 — Songs for a Memorial: Artist Steven Evans explored the relationship between music, collective memory, celebration, and loss through a temporary light installation.

        Ongoing — Activism: Organizations continue to use the memorial to advocate for healthcare access, medication, and LGBTQ+ equality.

        A living memorial: Rather than undergoing a complete change in meaning, the memorial has continued to expand its original purpose, connecting historical remembrance with present-day social issues.`
      ],
      [
        "forgotten",
        "Forgotten",

        `Was it forgotten: No.

        There is evidence of continued public engagement through vigils, educational programming, exhibitions, artistic commissions, and political advocacy.

        The memorial actively encourages intergenerational dialogue, particularly among younger people who did not experience the early years of the epidemic firsthand.

        Its creation can itself be understood as an intervention against collective forgetting.`
      ],
    ]
  },


  // King George III Monument
  "king-george": {
    image: "image/king-george.jpeg",
    phases: [
      [
        "proposed",
        "Proposed",

        `Date proposed: June 1766.

        Proposed by: The New York Colonial Assembly.

        Why was it proposed?

        The New York Assembly commissioned an equestrian statue of King George III following the repeal of the Stamp Act of 1765, which had imposed taxes on printed materials throughout the American colonies.

        The Assembly also commissioned a statue of William Pitt the Elder, a British politician who supported repealing the legislation.

        Both monuments were intended to express gratitude toward British leadership and reinforce the relationship between the American colonies and Britain.`
      ],
      [
        "funded",
        "Funded",

        `Funded by: The New York Colonial Assembly.

        Funding type: Colonial government funding.

        Commissioned artist: Joseph Wilton, a London-based sculptor.

        Additional expenses: Marble pedestal, transportation, installation, and protective iron fencing.

        Exact cost: Not yet verified through the available sources.

        Unlike monuments financed through private donations or grassroots fundraising, this monument was commissioned by a governing institution.

        The Assembly subsequently invested additional resources in protecting the sculpture as opposition to British rule increased.`
      ],
      [
        "created",
        "Created",

        `Date commissioned: June 1766.

        Date completed: 1770.

        Date installed: August 1770.

        Sculptor: Joseph Wilton.

        Sculptural design: Wilton depicted King George III in the tradition of Roman imperial equestrian sculpture. The equestrian format drew inspiration from classical representations of Roman emperors, associating the king with imperial authority and leadership.

        Why was it created?

        • Express gratitude for the repeal of the Stamp Act.

        • Demonstrate colonial loyalty to the British monarchy.

        • Celebrate King George III as a benevolent ruler.

        • Reinforce Britain's political authority in the colonies.

        • Establish a visible representation of imperial power within New York City.

        Image clarification: The illustration is a later historical reconstruction, not a contemporary depiction of the original statue.

        Date clarification: Historical sources do not consistently identify the precise installation date. August 1770 is recorded until the exact date can be confirmed through primary documentation.`
      ],
      [
        "celebrated",
        "Celebrated",

        `Who celebrated and supported the monument?

        • New York Colonial Assembly: Commissioned the statue to express gratitude and loyalty.

        • British colonial officials: Recognized the monument as a representation of royal authority.

        • British loyalists: Supported continued allegiance to the Crown.

        • Colonial residents who welcomed the repeal of the Stamp Act: Associated the monument with political concessions from Britain.

        • British military personnel: Recognized the symbolic presence of the monarchy near Fort George.

        Public celebration: The monument's installation was accompanied by public celebrations and ceremonial activities.

        However, its reception changed considerably as colonial relations with Britain deteriorated.`
      ],
      [
        "contested",
        "Contested",
        `Who contested the monument?

        • Sons of Liberty: Opposed British taxation and imperial authority.

        • American Patriots: Supported colonial independence.

        • Continental soldiers: Viewed the monarchy as an opposing political authority.

        • Anti-monarchist colonists: Rejected the king's continued authority over the American colonies.

        Why was it contested?

        The statue became increasingly contested as colonists began to associate King George III with political oppression rather than benevolent leadership.

        1773: Concerns about damage prompted the Colonial Assembly to pass legislation protecting public statues.

        1775: Ceremonies honoring the monarchy were reportedly met with public hostility.

        Differing perspectives: Not every colonist supported the statue's destruction. British loyalists opposed revolutionary resistance, and George Washington discouraged soldiers from independently carrying out similar acts.

        Historical uncertainty: The exact identities of every participant responsible for the statue's eventual destruction remain uncertain.`
      ],
      [
        "renamed",
        "Renamed",

        `Was it renamed: No.

        There is no documented formal renaming of the statue.

        Historical institutions continue to identify it as the Equestrian Statue of King George III or the Statue of King George III.

        Although its symbolic meaning changed dramatically, its historical title remained associated with the British monarch.`
      ],
      [
        "removed",
        "Removed",

        `Was it removed: Yes.

        Date removed: July 9, 1776.

        Removed by: American revolutionaries.

        The statue was forcibly removed following a public reading of the Declaration of Independence in New York City.

        Its removal represented a symbolic rejection of British sovereignty and an assertion of American independence.

        It was not removed through a formal governmental relocation or deaccessioning process. Its destruction was an act of revolutionary iconoclasm.

        Iconoclasm: The deliberate destruction of images or objects associated with political, religious, or cultural authority.`
      ],
      [
        "destroyed",
        "Destroyed",

        `Was it destroyed: Yes, although several original fragments survive.

        Much of the statue's lead was repurposed to support the American Revolutionary War.

        Surviving sculptural fragments: Portions of the original statue, including a fragment of the horse's tail, are preserved in the collection of The New York Historical.

        The original marble pedestal remained at Bowling Green until 1818. The complete statue was never restored to its original location.

        Classification: Destroyed, with surviving fragments preserved in museum collections, rather than completely lost.`
      ],
      [
        "reinterpreted",
        "Reinterpreted",

        `Was it reinterpreted: Yes.

        The monument transformed from a symbol of British sovereignty into a symbol of American independence, revolutionary resistance, and the politics of public memory.

        1770 — Royal authority:
        Represented colonial gratitude, loyalty, and Britain's political power.

        1776 — Revolutionary resistance:
        Its destruction became associated with rejecting British rule and establishing American independence.

        1909–1976 — Patriotic commemoration:
        Historical reenactments, parades, and reproductions celebrated the destruction of the monument as part of America's founding history.

        2022 — Contemporary monument debates:
        The exhibition Monuments: Commemoration and Controversy reconsidered the statue in relation to contemporary questions of representation, historical authority, and monument removal.

        The monument's reinterpretation is particularly interesting because the original object no longer exists in its entirety. Its meaning continues to evolve through paintings, historical reenactments, surviving fragments, museum exhibitions, and digital reproductions.`
      ],
      [
        "forgotten",
        "Forgotten",

        `Was it forgotten: No.

        Although the statue was destroyed in 1776, it was not forgotten. Instead, its destruction became a significant event in American Revolutionary history, transforming the monument from a symbol of British royal authority into a symbol of American independence and resistance.

        The monument continues to be remembered through:

        • Surviving fragments preserved in museum collections.
        • Historical paintings and illustrations depicting its destruction.
        • Historical reenactments and commemorative celebrations.
        • Scholarly research and academic publications.
        • Museum exhibitions exploring the removal of controversial monuments.

        Evidence of continued remembrance:

        1852–1853: Johannes Adam Simon Oertel painted Pulling Down the Statue of King George III, New York City.

        1909: The Hudson-Fulton Celebration featured a parade float recreating the statue's destruction.

        2017: The Museum of the American Revolution presented a digital reenactment of its destruction.

        2019: Art historian Wendy Bellion published a book examining the monument's destruction and cultural afterlife.

        2022: The exhibition Monuments: Commemoration and Controversy displayed surviving fragments and connected the statue to contemporary monument debates.

        The statue is now remembered more for why it was taken down than why it was originally erected.`
      ]
    ]
  },

  // Shorakkopoch Rock Monument
  "shorakkopoch": {
    image: "image/Shorakkopoch.jpeg",
    phases: [
      [
        "proposed",
        "Proposed",

        `Proposed by: The Peter Minuit Post 1247 of the American Legion.

        The veterans' organization was responsible for establishing and dedicating the historical marker in 1954 as part of New York City's 300th anniversary celebrations.

        Why was it proposed?

        The boulder replaced the remains of a historic tulip tree traditionally associated with the purported transaction between Peter Minuit and Indigenous inhabitants.

        Historical uncertainty: The exact year the monument was first proposed and the individual who originally suggested it remain unverified.`
      ],
      [
        "funded",
        "Funded",

        `Identified sponsor: Peter Minuit Post 1247 of the American Legion.

        Funding information:

        • Funding type: Not independently verified.

        • Total cost: Unknown.

        • Government financial contribution: Not verified.

        • Individual donors: Unknown.

        Although the American Legion is credited with erecting the monument, it remains unclear whether the organization financed the entire project or received outside financial assistance.

        The monument's sponsorship is documented on its original plaque.`
      ],
      [
        "created",
        "Created",

        `Dedicated: 1954.

        The boulder itself is naturally occurring; its establishment as a commemorative monument dates to 1954, when the bronze plaque was installed.

        Why was it created?

        • To commemorate New York City's 300th anniversary.

        • To commemorate the purported acquisition of Manhattan by Peter Minuit in 1626.

        • To acknowledge the historical tulip tree associated with the transaction.

        • To acknowledge the Indigenous settlement that previously occupied the surrounding area.

        Although the monument acknowledges Indigenous inhabitants, its historical narrative primarily focuses on Dutch acquisition and colonial settlement.`
      ],
      [
        "celebrated",
        "Celebrated",

        `Who has supported or preserved the monument?

        • Peter Minuit Post 1247, American Legion: Established and dedicated the monument.

        • NYC Department of Parks and Recreation: Includes the monument within its public park collection.

        • Local heritage enthusiasts: Document the marker and the history of the surrounding area.

        Historically, the monument contributed to a commemorative narrative that presented Dutch colonial settlement as a foundational moment in New York City's development.

        Important distinction: Preserving the historical marker does not necessarily mean endorsing the historical claims it makes.

        No currently organized movement specifically supporting the original inscription has been identified.`
      ],
      [
        "contested",
        "Contested",

        `Indigenous advocates, community activists, and scholars have directly challenged the monument's historical narrative.

        Who contested the monument?

        • Isabel Amarante: Launched a 2023 petition demanding replacement of the original plaque.

        • Delaware Nation Historic Preservation Office: According to the petition, expressed support and willingness to consult on new signage.

        • Petition signatories: Called for a memorial that presents history from a Lenape perspective.

        • Curtis Zunigha, Lenape Center: Challenged the Eurocentric narrative of a peaceful purchase of Manhattan.

        • Peter A. Douglas: Questioned the historical evidence identifying Inwood Hill Park as the transaction's location.

        • Talbert and co-authors: Examined the plaque's role in perpetuating Indigenous erasure through public historical narratives.

        Why was it contested?

        Historical accuracy: No conclusive documentary evidence establishes that the transaction occurred at this particular location.

        Colonial perspectives: The inscription presents Manhattan's acquisition primarily through the perspective of European settlers.

        Land ownership: Indigenous advocates challenge the assumption that the parties shared the same understanding of permanent land ownership and transfer.

        Indigenous erasure: The plaque's description of the tree as the final living connection to the Indigenous inhabitants suggests that their presence belongs exclusively to the past.

        2023 Petition for Replacement:

        On June 1, 2023, Isabel Amarante launched a petition titled "Replace the Colonial Plaque on Shorakapkok Rock in Inwood Hill Park."

        The petition calls for the original plaque to be removed and replaced with an inscription developed by the leadership of the Delaware Nation. At the time of research, the petition had received more than 1,000 signatures.

        Important distinction: The petition seeks to replace the plaque rather than destroy the boulder itself.`
      ],
      [
        "renamed",
        "Renamed",

        `No documented formal renaming.

        However, several spelling variations exist:

        • Shorakkopoch Rock
        • Shorakapok Rock
        • Shorakapkok Rock
        • Skorakopock

        These variations reflect different historical transcriptions of the Indigenous place name associated with the area. They do not necessarily represent official changes to the monument's name.

        Status: Not formally renamed; alternate names documented.`
      ],
      [
        "removed",
        "Removed",

        `No confirmed removal. However, removal of the plaque has been proposed.

        The 2023 petition specifically requests the removal and replacement of the bronze inscription. The sources reviewed do not establish that this demand has been implemented.

        Status: Proposed removal of the plaque, not a confirmed removal of the monument.`
      ],
      [
        "destroyed",
        "Destroyed",

        `No documented destruction of the monument.

        However, the monument replaced a historical natural landmark that no longer survives.

        Timeline of the site's transformation:

        • Great Tulip Tree: Died in the 1930s.

        • Remaining tree stump: Eventually removed.

        • Commemorative boulder: Established in 1954.

        • Original bronze plaque: Subject of a replacement petition in 2023.

        The monument represents a form of commemorative replacement, where a historical natural landmark was replaced by a manufactured interpretation of its significance.`
      ],
      [
        "reinterpreted",
        "Reinterpreted",

        `Yes. Its meaning has shifted from commemorating colonial acquisition toward generating discussions about Indigenous history, historical accuracy, and authority over public memory.

        How has its meaning changed over time?

        Before the 1930s: The tulip tree was associated with the legendary purchase of Manhattan.

        1954: The boulder and plaque commemorated Dutch settlement and NYC's colonial origins.

        2009: Historical research questioned whether the transaction occurred at this location.

        2023: Community advocates demanded a replacement plaque reflecting Lenape perspectives.

        2024: Indigenous advocates publicly challenged the broader narrative of Manhattan's purchase.

        2026: Academic research examined the plaque as an example of Indigenous erasure in public spaces.

        The monument has undergone conceptual reinterpretation without a confirmed physical alteration. Its original narrative is being challenged through scholarship, community advocacy, and alternative historical perspectives.`
      ],
      [
        "forgotten",
        "Forgotten",

        `No, although it has limited public prominence compared with other Manhattan monuments.

        The petition, contemporary reporting, and scholarly research demonstrate that the monument remains relevant to conversations surrounding Indigenous representation.

        However, the monument raises another question: Does its inscription contribute to the collective forgetting of Indigenous histories, displacement, and continued presence?

        Rather than being entirely forgotten itself, the monument has been criticized for perpetuating a historical narrative that overlooks the survival of Indigenous communities.`
      ]
    ]
  },

  // George Floyd Bust Monument
  "floyd": {
    image: "image/floyd.jpeg",
    phases: [
      [
        "proposed",
        "Proposed",

        `Proposed by: Chris Carnabuci, in collaboration with Confront Art and Terrence Floyd.

        When was it proposed?

        Summer 2020: Carnabuci began creating smaller sculptures as an artistic response to George Floyd's murder and the nationwide protests.

        April 2021: Lindsay Eshelman, co-founder of Confront Art, met Terrence Floyd, George Floyd's brother. This meeting helped develop the project into a larger public art installation.

        Family involvement: Terrence Floyd approved the project and participated in determining how his brother would be represented.`
      ],
      [
        "funded",
        "Funded",

        `Primary organizing and production partner: Confront Art, working alongside the We Are Floyd Foundation.

        Who contributed to the project?

        • Confront Art: Project development, production, and exhibition coordination.

        • Andrew Cohen and Lindsay Eshelman: Co-founders of Confront Art.

        • Chris Carnabuci: Artistic design and fabrication.

        • We Are Floyd Foundation: Community and charitable partnership.

        • NYC Parks: Institutional support for the Manhattan exhibition.

        • Union Square Partnership: Public exhibition partnership.

        Financial information: The exact financial contributions, production budget, and individual donors have not been verified.

        Important distinction: Government authorization and exhibition support should not automatically be classified as government funding.`
      ],
      [
        "created",
        "Created",

        `Date developed: 2020–2021.

        Date publicly unveiled: June 19, 2021.

        Artist/sculptor: Chris Carnabuci.

        3D model creators: Daniel Edwards and Rodman Edwards.

        Medium: Layered, precision-cut plywood.

        Dimensions: Approximately six-foot bust on a pedestal.

        Original location: Flatbush and Nostrand Avenues, Brooklyn.

        Dedication: Juneteenth, 2021.

        Why was it created?

        • Honor George Floyd's life and memory.

        • Raise awareness of racial injustice and police brutality.

        • Encourage conversations about systemic racism.

        • Provide a publicly accessible space for remembrance.

        • Support charitable organizations and continued community activism.

        Historical significance: The choice of Juneteenth connected Floyd's commemoration with the broader history of Black freedom and civil rights in the United States.`
      ],
      [
        "celebrated",
        "Celebrated",

        `Who celebrated and supported the monument?

        • Terrence Floyd: Supported the public commemoration of his brother.

        • We Are Floyd Foundation: Connected the artwork with community advocacy.

        • Chris Carnabuci: Created the work to encourage social awareness and dialogue.

        • Confront Art: Promoted public art as a means of addressing social issues.

        • Farah Louis: NYC Council member who supported its Brooklyn installation and restoration.

        • Papoose: Spoke at the Juneteenth unveiling and contributed words displayed on the pedestal.

        • Community members and volunteers: Participated in celebrations and restoration efforts.

        • NYC Parks and Union Square Partnership: Supported its subsequent Manhattan exhibition.

        Public celebration: The monument's unveiling brought together Floyd's family, local residents, elected officials, and advocates for racial justice.`
      ],
      [
        "contested",
        "Contested",

        `Was it contested: Yes. The sculpture experienced two documented incidents of vandalism in 2021.

        Timeline of opposition:

        • June 24, 2021 — Brooklyn: The sculpture was defaced with black paint and markings associated with a white supremacist organization.

        • October 3, 2021 — Manhattan: An individual splashed gray paint across the sculpture's face during its Union Square exhibition.

        Who contested the monument?

        The NYPD investigated both incidents. The Brooklyn incident contained explicit white supremacist imagery, while the exact motivation behind the Manhattan incident was not established in the sources reviewed.

        Form of contestation: The vandalism can be understood as a form of contestation through physical intervention, rather than a formal petition or government-led campaign to remove the monument.

        Important distinction: No documented organized public campaign demanding the statue's permanent removal was identified in the research.`
      ],
      [
        "renamed",
        "Renamed",

        `Was it renamed: No.

        Original title: FLOYD.

        When the sculpture moved to Manhattan, it became part of a larger public art exhibition titled SEEINJUSTICE, alongside sculptures of Breonna Taylor and John Lewis.

        Important distinction: This was a change in exhibition context, not a formal renaming of the individual artwork.`
      ],
      [
        "removed",
        "Removed",

        `Was it removed: Yes, through a planned relocation rather than a forced removal.

        Timeline of relocation and restoration:

        June 19, 2021 — Brooklyn: Unveiled at Flatbush Junction as a temporary public art installation.

        June 24, 2021 — Vandalized: Organizers and local officials began coordinating repairs.

        October 1, 2021 — Manhattan: Exhibited in Union Square as part of SEEINJUSTICE.

        October 3, 2021 — Vandalized again: Subsequently cleaned and restored.

        November 2021 — Refurbished: Underwent further restoration following the public exhibitions.

        December 2021 — Auction announced: Sotheby's announced that the sculpture would be offered at auction to benefit charitable organizations.

        Important distinction: Its relocation to Manhattan was already planned before the first incident of vandalism. Therefore, the vandalism should not be identified as the primary cause of its removal from Brooklyn.`
      ],
      [
        "destroyed",
        "Destroyed",

        `Was it destroyed: No. The monument was vandalized twice but was restored.

        Restoration: The original wooden sculpture was refurbished in November 2021.

        Commercial art market: Sotheby's subsequently announced its intended sale, with proceeds supporting charitable causes associated with Floyd and Taylor.

        This introduced another phase in the monument's life cycle: its transition from a publicly exhibited memorial to an artwork offered on the commercial art market.

        Current whereabouts: The final auction outcome, current ownership, and present physical location have not been verified.

        Database status: Removed, relocated, vandalized, and restored; not destroyed as of its last verified documentation.`
      ],
      [
        "reinterpreted",
        "Reinterpreted",

        `Was it reinterpreted: Yes. Its meaning has expanded through relocation, vandalism, restoration, and its relationship with the commercial art market.

        How has its meaning evolved?

        2020 — Artistic conception: An artist's personal response to racial injustice and George Floyd's murder.

        June 2021 — Brooklyn installation: A community memorial connecting Floyd's legacy with Juneteenth and Black liberation.

        June 2021 — Vandalism: Became a physical representation of ongoing racial hostility.

        October 2021 — Manhattan installation: Became part of a collective narrative about racial justice and civil rights alongside Breonna Taylor and John Lewis.

        October–November 2021 — Restoration: Community participation in restoring the sculpture reinforced its significance as a symbol of solidarity and resistance.

        December 2021 — Auction announcement: Introduced a charitable and commercial dimension to the artwork's purpose.

        Scholarly interpretation: In their 2022 article, "Monumentality, Memoryscapes, and the Politics of Place," Reuben Rose-Redwood and his co-authors discuss the Brooklyn George Floyd statue. They examine how its installation and subsequent vandalism demonstrate the competing political and cultural values associated with public commemorative spaces.

        The statue's meaning has not been entirely replaced. Instead, its experiences have added new layers of significance to its original purpose.`
      ],
      [
        "forgotten",
        "Forgotten",
        `Was it forgotten: Undetermined. Its public visibility has diminished, but its historical memory has been preserved.

        Although the sculpture is no longer displayed at its original Brooklyn location, it remains documented through:

        • Scholarly publications.
        • Photographs and digital documentation.
        • Contemporary news coverage.
        • Exhibition records.
        • Auction documentation.
        • Records of community-led restoration.

        Current public engagement: There is insufficient evidence to determine whether this particular sculpture continues to receive active public engagement.

        Important distinction: A monument's absence from public space does not necessarily mean that it has been forgotten. Its historical memory can continue to be preserved through documentation, even when its physical location remains unknown.`
      ]
    ]
  }
};




/* Stores the research sources for each monument */
const monumentSources = {
  "gay-liberation": [
    {
      title: "Gale Literature Resource Center. [Article related to the Gay Liberation Monument].",
      url: "https://go.gale.com/ps/anonymous?id=GALE%7CA568973392&sid=googleScholar&v=2.1&it=r&linkaccess=abs&issn=15321118&p=LitRC&sw=w"
    },
    {
      title: "Christopher Park Alliance. (n.d.). Art & monuments.",
      url: "https://www.christopherpark.org/art-monuments/"
    },
    {
      title: "Gay Liberation Monument. (n.d.). In Wikipedia. Retrieved December 9, 2026.",
      url: "https://en.wikipedia.org/wiki/Gay_Liberation_Monument"
    },
    {
      title: "New York City Department of Parks & Recreation. (n.d.). Gay liberation.",
      url: "https://www.nycgovparks.org/parks/christopher-park/monuments/575"
    },
    {
      title: "New York University. (n.d.). Gay Liberation Monument.",
      url: "https://www.nyu.edu/life/arts-culture-and-entertainment/galleries/galleries-and-sites/Gay-Liberation-Monument.html"
    },
    {
      title: "[Article with unverified title and author]. (n.d.). The Gay & Lesbian Review.",
      url: "https://glreview.org/article/article-526/"
    }
  ],

  sims: [
    {
      title: "CBS News. (2018, April 17). Statue of J. Marion Sims being removed from NYC's Central Park.",
      url: "https://www.cbsnews.com/news/j-marion-sims-statue-being-removed-from-nycs-central-park/"
    },
    {
      title: "Lewis, D. (2018, April 16). Controversial Central Park statue will be moved. WNYC.",
      url: "https://wnyc.org/story/controversial-central-park-statue-will-be-moved"
    },
    {
      title: "Miller, T. (2017, August 24). The Dr. J. Marion Sims statue – Central Park at 103rd Street. Daytonian in Manhattan.",
      url: "https://daytoninmanhattan.blogspot.com/2017/08/the-dr-j-marion-sims-statue-central.html"
    },
    {
      title: "Sayej, N. (2018, April 21). J Marion Sims: Controversial statue taken down but debate still rages. The Guardian.",
      url: "https://www.theguardian.com/artanddesign/2018/apr/21/j-marion-sims-statue-removed-new-york-city-black-women"
    },
    {
      title: "Sculpture by Vinnie Bagwell to replace controversial public monument in New York’s Central Park. (n.d.). Artforum.",
      url: "https://www.artforum.com/news/sculpture-by-vinnie-bagwell-to-replace-controversial-public-monument-in-new-yorks-central-park-244972/"
    }
  ],

  roosevelt: [
    {
      title: "American Museum of Natural History. (n.d.-a). Addressing the statue.",
      url: "https://www.amnh.org/exhibitions/addressing-the-statue"
    },
    {
      title: "American Museum of Natural History. (n.d.-b). What did the artists and planners intend?",
      url: "https://www.amnh.org/exhibitions/addressing-the-statue/artist-intent"
    },
    {
      title: "American Museum of Natural History Research Library. (n.d.). [Corporate entity archival record].",
      url: "https://data.library.amnh.org/archives/agents/corporate_entities/138"
    },
    {
      title: "Associated Press. (2020, June 23). Teddy Roosevelt statue to be removed from famed natural history museum in New York. CBS News.",
      url: "https://www.cbsnews.com/news/teddy-roosevelt-statue-new-york-natural-history-museum-removal/"
    },
    {
      title: "Equestrian statue of Theodore Roosevelt (New York City). (2026, November 23). In Wikipedia.",
      url: "https://en.wikipedia.org/w/index.php?title=Equestrian_Statue_of_Theodore_Roosevelt_(New_York_City)&oldid=1387393851"
    },
    {
      title: "Gershon, L. (2021, November 23). Controversial Teddy Roosevelt statue will be moved from NYC to North Dakota. Smithsonian Magazine.",
      url: "https://www.smithsonianmag.com/smart-news/controversial-nyc-roosevelt-statue-moving-to-north-dakota-180979111/"
    },
    {
      title: "West, M. I. (2022, February 16). The other Theodore Roosevelt statue at the American Museum of Natural History: A more fitting tribute to the conservation president. Gotham Gazette.",
      url: "https://www.gothamgazette.com/130-opinion/11084-other-theodore-roosevelt-statue-american-museum-natural-history/"
    }
  ],

  columbus: [
    {
      title: "New York City Department of Parks & Recreation. (n.d.). Christopher Columbus.",
      url: "https://www.nycgovparks.org/parks/central-park/monuments/299"
    },
    {
      title: "Central Park Conservancy. (n.d.). Columbus Circle monument.",
      url: "https://www.centralparknyc.org/locations/columbus-circle-monument"
    },
    {
      title: "Columbus monument, Columbus Circle, NYC. (n.d.). Clio.",
      url: "https://theclio.com/entry/100336"
    },
    {
      title: "National Italian American Foundation. (2018, January 12). The National Italian American Foundation celebrates the preservation of the Columbus Circle statue [Press release].",
      url: "https://www.niaf.org/niaf_event/national-italian-american-foundation-celebrates-preservation-columbus-circle-statue/"
    },
    {
      title: "[News article concerning the Christopher Columbus and J. Marion Sims statues]. (n.d.). NBC New York.",
      url: "https://www.nbcnewyork.com/news/local/christopher-columbus-statue-controversial-marion-sims/468932/"
    }
  ],

  marsha: [
    {
      title: "Andrew, S. (2021, August 28). A bust of Marsha P. Johnson went up near the Stonewall Inn as a tribute to the transgender activist. CNN.",
      url: "https://www.cnn.com/2021/08/28/us/marsha-p-johnson-bust-new-york-trnd"
    },
    {
      title: "Lesbian, Gay, Bisexual & Transgender Community Center. (n.d.). A love letter to Marsha.",
      url: "https://gaycenter.org/spaces/a-love-letter-to-marsha/"
    },
    {
      title: "McDermott, J., & Outreach Staff. (2022, August 9). Remembering transgender icon Marsha P. Johnson, a saint of welcome. Outreach.",
      url: "https://outreach.faith/2022/08/remembering-transgender-icon-marsha-p-johnson-a-saint-of-welcome/"
    },
    {
      title: "Weaver, S. (2021, August 25). The first transgender statue in an NYC park has been erected. Time Out New York.",
      url: "https://www.timeout.com/newyork/news/the-first-transgender-statue-in-an-nyc-park-has-been-erected-082521"
    },
    {
      title: "Erlick, E. (n.d.). A love letter to Marsha.",
      url: "https://elierlick.com/marsha/"
    }
  ],

  "aids-memorial": [
    {
      title: "New York City AIDS Memorial. (n.d.). New York City AIDS Memorial.",
      url: "https://www.nycaidsmemorial.org"
    },
    {
      title: "New York City Department of Parks & Recreation. (n.d.). NYC AIDS Memorial Park at St. Vincent’s Triangle.",
      url: "https://www.nycgovparks.org/parks/nyc-aids-memorial-park-at-st-vincent-s-triangle"
    },
    {
      title: "New York City AIDS Memorial. (n.d.). In Wikipedia. Retrieved December 11, 2026.",
      url: "https://en.wikipedia.org/wiki/New_York_City_AIDS_Memorial"
    },
    {
      title: "New York City Tourism + Conventions. (n.d.). New York City AIDS Memorial.",
      url: "https://www.nyctourism.com/attractions-tours/new-york-city-aids-memorial/"
    },
    {
      title: "Moore, J. R. (2015, December). Full disclosure: Speaking personally at the New York City AIDS Memorial. The Avery Review, (12).",
      url: "https://averyreview.com/issues/12/full-disclosure"
    },
    {
      title: "Wolters, J. (2020). AIDS memorials from obituaries to artworks – A photo essay. Science Museum Group Journal, (14).",
      url: "https://doi.org/10.15180/201403"
    }
  ],

  "king-george": [
    {
      title: "The Bowery Boys. (2026, June). Tearing down King George: The monumental summer of 1776.",
      url: "https://www.boweryboyshistory.com/2026/06/tearing-down-king-george-the-monumental-summer-of-1776.html"
    },
    {
      title: "ABC7 Chicago. (n.d.). [Video relating to the King George III monument].",
      url: "https://abc7chicago.com/videoClip/18960153/"
    },
    {
      title: "Connecticut Society of the Sons of the American Revolution. (n.d.). King George’s head.",
      url: "https://www.sarconnecticut.org/king-georges-head/"
    },
    {
      title: "Fraunces Tavern Museum. (n.d.). Tearing down King George statue.",
      url: "https://www.frauncestavernmuseum.org/king-george"
    },
    {
      title: "New York Historical. (n.d.). A horse’s tail: How New York Historical got a legendary piece of the King George III statue [Provisional title].",
      url: "https://www.nyhistory.org/blogs/horses-tail-new-york-historical-got-legendary-piece-king-george-iii-statue"
    },
    {
      title: "Oertel, J. A. S. (ca. 1852). Pulling down the statue of King George III, N.Y.C. [Painting]. New-York Historical Society.",
      url: "https://ca.wikipedia.org/wiki/Fitxer:Johannes_Adam_Simon_Oertel_Pulling_Down_the_Statue_of_King_George_III,_N.Y.C._ca._1859.jpg"
    }
  ],

  "shorakkopoch": [
    {
      title: "Visiting a Museum. (2017, July 12). Shorakkopoch Rock, Inwood Hill Park, New York, NY.",
      url: "https://visitingamuseum.com/2017/07/12/shorakkopoch-rock-inwood-hill-park-new-york-ny/"
    },
    {
      title: "Douglas, P. A. (2009, April). The native place of Manhattan: Where did the Manhattan “purchase” take place? New Netherland Institute.",
      url: "https://newnetherlandinstitute.org/content/the-native-place-of-manhattan-where-did-the-manhattan-purchase-take-place/"
    },
    {
      title: "Landers, S. (n.d.). Shorakkopoch Rock. About Place Journal.",
      url: "https://aboutplacejournal.org/article/shorakkopoch-rock/"
    },
    {
      title: "New York City Department of Parks & Recreation. (n.d.). Inwood Hill Park: Monuments.",
      url: "https://www.nycgovparks.org/parks/inwood-hill-park/monuments"
    }
  ],

  "floyd": [
    {
      title: "Associated Press. (2021, October 3). George Floyd memorial statue in New York City defaced again.",
      url: "https://apnews.com/article/death-of-george-floyd-new-york-new-york-city-brooklyn-vandalism-0f7bbc312feb88c26b4a2bb099a98fee"
    },
    {
      title: "Bust of George Floyd. (n.d.). In Wikipedia. Retrieved December 10, 2026.",
      url: "https://en.wikipedia.org/wiki/Bust_of_George_Floyd"
    },
    {
      title: "FOX 5 NY Staff. (2021, October 4). George Floyd statue vandalized in Union Square. FOX 5 New York.",
      url: "https://www.fox5ny.com/news/newly-unveiled-george-floyd-statue-vandalized-in-union-square"
    },
    {
      title: "George Floyd 6-foot statue unveiled in Brooklyn. (2021, June 19). ABC7 New York.",
      url: "https://abc7ny.com/post/george-floyd-statue-juneteenth-black-lives-matter/10809446/"
    },
    {
      title: "[News article about the relocation of the George Floyd statue]. (2021, July 23). CNN.",
      url: "https://www.cnn.com/2021/07/23/us/nyc-george-floyd-statue-move"
    },
    {
      title: "[News article about an arrest following the vandalism of the George Floyd statue]. (2021, October 28). NPR.",
      url: "https://www.npr.org/2021/10/28/1050030939/george-floyd-statue-vandalism-actor-arrested-new-york"
    }
  ]
};

/* Connects JavaScript to the HTML elements */
const cards = document.getElementById("phase-cards");
const svg = document.querySelector(".arrows");
const clearButton = document.getElementById("clear-all");

/* Connects the monument dropdown and photograph */
const monumentSelect = document.getElementById("monument-select");
const monumentImage = document.querySelector(".monument img");

/* Connects the sources section to JavaScript */
const sourcesList = document.getElementById("sources-list");
const sourcesMonumentTitle = document.getElementById("sources-monument-title");

/* Displays sources for the selected monument */
function updateSources() {
  const selected = monumentSelect.value;

  if (!selected) {
    sourcesMonumentTitle.textContent =
      "Select a monument to explore its references.";
    sourcesList.innerHTML = "";
    return;
  }


  // Shows the monument name
  sourcesMonumentTitle.textContent =
    monumentSelect.options[monumentSelect.selectedIndex].text;

  // Removes sources from the previous monument
  sourcesList.innerHTML = "";

  // Adds sources for the current monument
  (monumentSources[selected] || []).forEach(source => {
    const item = document.createElement("li");
    const link = document.createElement("a");

    link.href = source.url;
    link.textContent = source.title;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    item.appendChild(link);
    sourcesList.appendChild(item);
  });
}

/* Remembers which phases are selected */
const visible = new Set();

/* Defines the SVG drawing system */
const svgNS = "http://www.w3.org/2000/svg";


/* Updates the diagram when phases are selected */
function renderDiagram() {

  // Prevents arrow calculations while the diagram is hidden
  if (document.querySelector(".diagram").hidden) return;


  // Removes old cards and arrows
  cards.innerHTML = "";

  svg.querySelectorAll(".phase-arrow")
    .forEach(arrow => arrow.remove());

  // Finds the selected phases for the current monument
 // Finds the selected phases for the current monument
const currentMonument = monuments[monumentSelect.value];

// Prevents errors when no monument has been selected
if (!currentMonument) return;

const selectedPhases = currentMonument.phases.filter(phase =>
  visible.has(phase[0])
);

  const total = selectedPhases.length;


  // Arranges cards in two columns around the monument
  const positions = [];

  selectedPhases.forEach((phase, index) => {
    let x, y;

    if (total === 1) {
      x = 500;
      y = 120;
    } else {
      const isLeft = index % 2 === 0;
      const row = Math.floor(index / 2);

      x = isLeft ? 140 : 860;
      y = 100 + row * 190;
    }

    positions.push([x, y]);
  });


  // Creates a card for each selected phase
  selectedPhases.forEach((phase, index) => {
    const [id, title, description] = phase;
    const [cardX, cardY] = positions[index];

    // Center of the diagram
    const cx = 500;
    const cy = 500;

    // Creates the information card
    const card = document.createElement("div");
    card.className = "phase-card";

    // Gives each phase card its own color category
    card.classList.add(id);

    // Positions the card
    card.style.left = `${cardX / 10}%`;
    card.style.top = `${cardY / 10}%`;

    // Adds the phase title and description
    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");

    // Bolds the labels before each colon
    const lines = description.split("\n");

    lines.forEach((line, index) => {
      const colonIndex = line.indexOf(":");

      if (colonIndex !== -1) {
        const bold = document.createElement("strong");
        bold.textContent = line.slice(0, colonIndex + 1);

        paragraph.appendChild(bold);
        paragraph.appendChild(
          document.createTextNode(line.slice(colonIndex + 1))
        );
      } else {
        paragraph.appendChild(document.createTextNode(line));
      }

      if (index < lines.length - 1) {
        paragraph.appendChild(document.createTextNode("\n"));
      }
    });

    card.append(heading, paragraph);
    cards.appendChild(card);


    // Measures the diagram and phase card
    const diagram = document.querySelector(".diagram");
    const diagramRect = diagram.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    const scaleX = 1000 / diagramRect.width;
    const scaleY = 1000 / diagramRect.height;

    // Finds the actual card boundaries
    const left = (cardRect.left - diagramRect.left) * scaleX;
    const right = (cardRect.right - diagramRect.left) * scaleX;
    const top = (cardRect.top - diagramRect.top) * scaleY;
    const bottom = (cardRect.bottom - diagramRect.top) * scaleY;

    // Finds the actual center of the phase card
    const actualCardX = (left + right) / 2;
    const actualCardY = (top + bottom) / 2;

    // Calculates the direction toward the card
    const dx = actualCardX - cx;
    const dy = actualCardY - cy;
    const angle = Math.atan2(dy, dx);

    const directionX = Math.cos(angle);
    const directionY = Math.sin(angle);

    // Sets where the arrow begins
    const startDistance = 145;
    const startX = cx + startDistance * directionX;
    const startY = cy + startDistance * directionY;


    // Finds where the arrow reaches the card's border
    const halfWidth = (right - left) / 2;
    const halfHeight = (bottom - top) / 2;

    // Calculates the distance from the monument to the card
    const distanceToCard = Math.hypot(dx, dy);

    // Finds where the arrow intersects the card's edge
    const distanceToEdge = Math.min(
      halfWidth / Math.max(Math.abs(directionX), 0.0001),
      halfHeight / Math.max(Math.abs(directionY), 0.0001)
    );

    // Keeps the arrowhead just outside the card
    const gap = 2;

    const endX = actualCardX - directionX * (distanceToEdge + gap);
    const endY = actualCardY - directionY * (distanceToEdge + gap);

    // Draws a thicker black line behind the white arrow
    const outline = document.createElementNS(svgNS, "line");

    outline.setAttribute("class", "phase-arrow");
    outline.setAttribute("x1", startX);
    outline.setAttribute("y1", startY);
    outline.setAttribute("x2", endX);
    outline.setAttribute("y2", endY);
    outline.setAttribute("stroke", "black");
    outline.setAttribute("stroke-width", "6");

    svg.appendChild(outline);
    // Draws the connecting arrow line
    const arrow = document.createElementNS(svgNS, "line");

    arrow.setAttribute("class", "phase-arrow");
    arrow.setAttribute("x1", startX);
    arrow.setAttribute("y1", startY);
    arrow.setAttribute("x2", endX);
    arrow.setAttribute("y2", endY);
    arrow.setAttribute("stroke", "white");
    arrow.setAttribute("stroke-width", "3");

    svg.appendChild(arrow);


    // Creates the arrowhead
    const arrowHead = document.createElementNS(svgNS, "path");

    const arrowSize = 15;

    const leftX = endX - arrowSize * Math.cos(angle - Math.PI / 6);
    const leftY = endY - arrowSize * Math.sin(angle - Math.PI / 6);

    const rightX = endX - arrowSize * Math.cos(angle + Math.PI / 6);
    const rightY = endY - arrowSize * Math.sin(angle + Math.PI / 6);

    // Defines the arrowhead shape
    arrowHead.setAttribute(
      "d",
      `M ${leftX} ${leftY} L ${endX} ${endY} L ${rightX} ${rightY}`
    );

    // Styles the arrowhead
    arrowHead.setAttribute("fill", "none");
    arrowHead.setAttribute("stroke", "white");
    arrowHead.setAttribute("stroke-width", "4");
    arrowHead.setAttribute("stroke-linejoin", "round");
    arrowHead.setAttribute("class", "phase-arrow");

    // Adds a black outline behind the white arrowhead
    const arrowHeadOutline = arrowHead.cloneNode(true);

    arrowHeadOutline.setAttribute("stroke", "black");
    arrowHeadOutline.setAttribute("stroke-width", "7");

    svg.appendChild(arrowHeadOutline);

    svg.appendChild(arrowHead);
  });
}

/* Connects the dropdown menu to JavaScript */
const phaseSelect = document.getElementById("phase-select");

// Adds check marks next to phases that have already been opened
function updatePhaseCheckmarks() {
  Array.from(phaseSelect.options).forEach(option => {
    const phase = option.value.trim().toLowerCase();

    if (phase === "") return;

    if (!option.dataset.originalLabel) {
      option.dataset.originalLabel = option.textContent.trim();
    }

    const label = visible.has(phase)
      ? "✓ " + option.dataset.originalLabel
      : option.dataset.originalLabel;

    option.textContent = label;
    option.label = label;
  });
}


/* Displays the selected phase */
function showSelectedPhase() {
    if (!monumentSelect.value) {
    phaseSelect.value = "";
    return;
  }
  const selectedPhase = phaseSelect.value.trim().toLowerCase();

  if (selectedPhase !== "") {
    visible.add(selectedPhase);
  }

  renderDiagram();
  updatePhaseCheckmarks();
}

/* Updates the diagram when the dropdown changes */
phaseSelect.addEventListener("change", showSelectedPhase);


/* Changes the monument and clears previous phase cards */
function changeMonument() {
  const selectedMonument = monuments[monumentSelect.value];


  // Changes the monument photograph
  monumentImage.src = selectedMonument
    ? selectedMonument.image
    : "image/question-statue.png";

  monumentImage.alt = selectedMonument
    ? monumentSelect.options[monumentSelect.selectedIndex].text
    : "A stone question mark resting on a classical pedestal";

phaseSelect.disabled = false;

  // Clears the previous monument's phases
  visible.clear();
  phaseSelect.value = "";

  // Updates the diagram
  renderDiagram();

  updatePhaseCheckmarks();

  // Updates the sources for the selected monument
  updateSources();
}

/* Updates the website when a new monument is selected */
monumentSelect.addEventListener("change", changeMonument);

/* Displays any selected phase when the page loads */
showSelectedPhase();

/* Displays sources for the first monument when the page loads */
updateSources();
/* Keeps arrows aligned when the window changes size */
window.addEventListener("resize", renderDiagram);

/* =========================================
   CATEGORY COMPARISON INFORMATION
   ========================================= */

const comparisonCategories = {

  // 1. Official vs. DIY
  "official-diy": {
    leftLabel: "Official",
    rightLabel: "DIY",

    leftMonument: "gay-liberation",
    rightMonument: "marsha",

    leftName: "Gay Liberation Monument",
    rightName: "A Love Letter to Marsha",

    color: "#EFB1C5",

    description: `I chose to compare these two monuments because, although they both symbolize LGBTQ+ liberation and commemorate the history of a community, the circumstances of their creation and public reception are very different.

George Segal’s Gay Liberation Monument was officially commissioned to commemorate the Stonewall uprising, using white-painted figures in everyday poses to normalize same-sex relationships and express affection, intimacy, and humanity. Although the white figures were characteristic of Segal’s artistic style, some members of the LGBTQ+ community felt that the monument failed to accurately represent the racial and gender diversity of those who contributed to the movement.

In contrast, A Love Letter to Marsha, created by sculptor Jesse Pallotta alongside transgender activists, was a guerrilla monument that emerged from the community’s frustration with the city’s delayed plans to memorialize Marsha P. Johnson and Sylvia Rivera. The decision to place the bust only a few feet away from the Gay Liberation Monument was intentional, acknowledging the individuals and identities that many felt were overlooked in the original monument.

What I find particularly interesting is the contradiction between an officially approved monument that faced criticism from the community it intended to represent and an unauthorized monument that received an outpouring of community support and eventually received a permit. This comparison questions whether the significance of a monument comes from its official recognition or from the appreciation and sense of representation it provides to a community.`
  },

  // 2. Removed vs. Reinterpreted
  "removed-reinterpreted": {
    leftLabel: "Removed",
    rightLabel: "Reinterpreted",

    leftMonument: "sims",
    rightMonument: "columbus",

    leftName: "J. Marion Sims Monument",
    rightName: "Christopher Columbus Monument",

    color: "#D4C2EB",

    description: `I chose to compare these two monuments because both men were celebrated for their historical contributions, yet their achievements were tainted by the decisions and actions they made to attain such recognition. While J. Marion Sims contributed to the advancement of modern gynecology through unethical experiments on enslaved Black women, Christopher Columbus’s voyages contributed to European colonization and the exploitation and suffering of Indigenous communities.

As their histories have been reconsidered, many have questioned whether these men deserve the honor and grandeur that their monuments provide. What I find contradictory is that both monuments faced public opposition, yet Sims’s monument was removed from Central Park in 2018, while Columbus’s monument was granted the opportunity to remain through the proposed reinterpretation of its historical significance.

Although I understand that some Italian Americans view Columbus as a symbol of their cultural heritage and identity, I question why celebrating one's culture should come at the expense of acknowledging the suffering of another. To me, reinterpreting a monument should not mean selectively remembering history to accommodate certain beliefs, especially when doing so allows a controversial figure to remain celebrated.

Just as collective activism influenced the removal of Sims’s monument and brought greater recognition to Indigenous Peoples’ Day, I hope to see that same collective effort lead to the removal of Columbus’s monument from its pedestal. I believe monuments should honor individuals whose achievements are worthy of remembrance rather than continue to glorify those whose legacies came at the expense of others.`
  },

  // 3. Celebrated vs. Controversial
  "celebrated-controversial": {
    leftLabel: "Celebrated",
    rightLabel: "Controversial",

    leftMonument: "aids-memorial",
    rightMonument: "roosevelt",

    leftName: "New York City AIDS Memorial",
    rightName: "Theodore Roosevelt Monument",

    color: "#F8CBA4",

    description: `I chose to compare these two monuments because both occupy prominent public spaces in high-traffic areas, making their presence and the messages they convey visible to everyone who passes. The New York City AIDS Memorial gains its significance from the devastating history it represents, symbolizing hope, resilience, and remembrance for those whose lives were lost too soon and those who survived the crisis. Its presence allows a community to collectively remember not only the lives lost but also the struggles against discrimination, social stigma, and inequalities in healthcare that shaped their experiences.

In contrast, Theodore Roosevelt’s monument was placed in front of the American Museum of Natural History to honor his contributions to conservation and his appreciation for science and exploration; however, the physical representation of Roosevelt elevated on horseback alongside a Black man and a Native American man on foot became a controversial reminder of racial hierarchies rather than a celebration of his accomplishments. What I find particularly interesting is how the artistic choices behind these monuments influenced their public reception, with the AIDS Memorial using an abstract architectural form to represent collective remembrance, while Roosevelt’s figurative representation eventually contributed to the monument’s removal.

Roosevelt’s monument could also fall within my Removed vs. Reinterpreted category, as the controversial statue was removed in 2022, while a different sculpture of Roosevelt remains inside the museum, depicting him seated on a bench where visitors can sit beside him at eye level. To me, this alternative representation creates a more approachable and humanizing image of Roosevelt, removing the physical hierarchy of the original monument and potentially symbolizing a sense of equality between the historical figure and the viewer.

This comparison made me question how much of a monument’s acceptance depends not only on what it intends to represent but also on how that history is visually communicated to the public, as its physical representation can shape viewers’ perceptions, evoke different emotional responses, and influence how they choose to remember the history it embodies.`
  },

  // 4. Destroyed vs. Still Present
  "destroyed-present": {
    leftLabel: "Destroyed",
    rightLabel: "Still Present",

    leftMonument: "king-george",
    rightMonument: "shorakkopoch",

    leftName: "King George III Monument",
    rightName: "Shorakkopoch Rock",

    color: "#D1D9B7",

    description: `I chose the King George III Monument because, throughout my research, I encountered several monuments that had been removed but very few that had been physically destroyed, making this monument particularly significant to my life cycle theory. The act of people coming together in 1776 to pull down a monument that was originally intended to honor a king whose authority they no longer accepted became a powerful symbol of rebellion and American independence.

Although most of the monument was destroyed, its history continues to live through surviving fragments, artistic representations, and museum exhibitions, almost as if the history of the monument itself has become a monument. What I find particularly interesting is how its destruction transformed its intended meaning from celebrating a king to commemorating his downfall and the resistance of the people.

In contrast, I chose Shorakkopoch Rock because it remains in its original location in Inwood Hill Park despite the controversy surrounding its plaque, which commemorates the alleged purchase of Manhattan from Indigenous people in 1626. The historical accuracy of the plaque has been questioned, not only because the exact location of the transaction remains uncertain but also because the narrative of a purchase can oversimplify the history of Indigenous dispossession and Dutch colonization. Unlike King George’s grand equestrian statue, the rock’s modest physical appearance may allow it to blend into its surroundings, making its controversial historical narrative less noticeable to those who pass it.

This comparison made me question how a monument that has been physically destroyed can remain so significant in public memory, while a monument that is still present can continue to communicate a disputed historical narrative, demonstrating that physical permanence does not necessarily determine what society chooses to remember or question.`
  },

  // 5. Remembered vs. Forgotten
  "remembered-forgotten": {
    leftLabel: "Forgotten",
    rightLabel: "Remembered",

    leftMonument: "floyd",
    leftName: "George Floyd Bust",

    singleImage: true,

    color: "#B5CDF1",

    description: `I chose to place the George Floyd Bust within both categories because I believe there is a difference between remembering a person and remembering what that person has come to represent. During a time when the COVID-19 pandemic had already overwhelmed the nation, the recording of George Floyd’s murder sparked nationwide outrage, protests, and conversations surrounding the long history of racial injustice and police brutality against Black Americans.

Unveiled on Juneteenth in Brooklyn in 2021, the monument was intended to commemorate Floyd not necessarily for the person he was before his death, but for the larger movement against racial injustice that his death inspired. However, the differing opinions surrounding Floyd’s personal history can overshadow the very message the monument was intended to communicate, shifting attention away from the circumstances of his death and the systemic issues it brought to light.

The repeated vandalism of the bust, both in Brooklyn and after its relocation to Union Square, demonstrates how contested its symbolism became, while efforts to restore it reflect the community’s determination to preserve its message. What I find particularly interesting is how a monument created to encourage remembrance can also become vulnerable to selective memory, where people remember certain aspects of a person's history while disregarding the larger significance of their memorialization.

I placed this monument within the Forgotten category not because George Floyd has necessarily been forgotten, but because I question whether the collective outrage and awareness that initially surrounded his death will continue to hold the same significance over time. To me, this comparison demonstrates that remembering a name or a historical event does not necessarily mean society continues to acknowledge the injustices that made it worthy of remembrance in the first place.`
  }

};
/* =========================================
   CATEGORY COMPARISON INTERACTION
   ========================================= */

// Connects the category explorer to HTML
const categorySelect =
  document.getElementById("category-select");

const comparisonSection =
  document.getElementById("category-comparison");

const comparisonImages =
  document.getElementById("comparison-images");

const comparisonDescription =
  document.getElementById("comparison-description");

const comparisonArrowLines =
  document.getElementById("comparison-arrow-lines");

const originalDiagram =
  document.querySelector(".diagram");


// Creates the photographs and labels
function createComparisonMonument(key, label, name) {

  const container = document.createElement("div");
  container.className = "comparison-monument";

  if (label) {
    const heading = document.createElement("h3");
    heading.textContent = label;
    container.appendChild(heading);
  }

  const image = document.createElement("img");

  // Reuses the original monument photograph
  image.src = monuments[key].image;
  image.alt = name;

  const monumentName = document.createElement("h4");
  monumentName.textContent = name;

  container.append(image, monumentName);

  return container;
}


// Draws a connecting arrow
function drawComparisonArrow(x1, y1, x2, y2) {

  const line = document.createElementNS(svgNS, "line");

  line.setAttribute("x1", x1);
  line.setAttribute("y1", y1);
  line.setAttribute("x2", x2);
  line.setAttribute("y2", y2);

  line.setAttribute("stroke", "black");
  line.setAttribute("stroke-width", "2");

  line.setAttribute(
    "marker-end",
    "url(#comparison-arrowhead)"
  );

  comparisonArrowLines.appendChild(line);
}


// Displays sources for the monuments being compared
function updateComparisonSources(category) {

  sourcesList.innerHTML = "";

  const keys = category.singleImage
    ? [category.leftMonument]
    : [category.leftMonument, category.rightMonument];

  sourcesMonumentTitle.textContent = category.singleImage
    ? category.leftName
    : category.leftName + " & " + category.rightName;

  keys.forEach(key => {

    (monumentSources[key] || []).forEach(source => {

      const item = document.createElement("li");
      const link = document.createElement("a");

      link.href = source.url;
      link.textContent = source.title;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      item.appendChild(link);
      sourcesList.appendChild(item);

    });

  });

}


// Displays the selected category
function showCategoryComparison() {

  const category =
    comparisonCategories[categorySelect.value];

  // Returns to the original monument explorer
  if (!category) {
    returnToMonument();
    return;
  }

  // Hides the original monument diagram
  originalDiagram.hidden = true;

  // Displays the category comparison
  comparisonSection.hidden = false;

  // Removes the previous comparison
  comparisonImages.innerHTML = "";
  comparisonArrowLines.innerHTML = "";

  comparisonImages.classList.remove(
    "single-comparison"
  );

  // Applies the category's corresponding color
  comparisonSection.style.setProperty(
    "--comparison-color",
    category.color
  );


  // Special layout for George Floyd
  if (category.singleImage) {

    comparisonImages.classList.add(
      "single-comparison"
    );

    const leftLabel = document.createElement("div");
    leftLabel.className = "comparison-side-label";
    leftLabel.textContent = category.leftLabel;

    const monument = createComparisonMonument(
      category.leftMonument,
      "",
      category.leftName
    );

    const rightLabel = document.createElement("div");
    rightLabel.className = "comparison-side-label";
    rightLabel.textContent = category.rightLabel;

    comparisonImages.append(
      leftLabel,
      monument,
      rightLabel
    );

    // One arrow underneath the centered photograph
    drawComparisonArrow(500, 5, 500, 115);

  } else {

    // Creates the monument on the left
    const leftMonument = createComparisonMonument(
      category.leftMonument,
      category.leftLabel,
      category.leftName
    );

    // Creates the VS circle
    const versus = document.createElement("div");
    versus.className = "comparison-vs";
    versus.textContent = "VS.";

    // Creates the monument on the right
    const rightMonument = createComparisonMonument(
      category.rightMonument,
      category.rightLabel,
      category.rightName
    );

    comparisonImages.append(
      leftMonument,
      versus,
      rightMonument
    );

    // Two arrows pointing toward the reasoning box
    drawComparisonArrow(210, 5, 420, 115);
    drawComparisonArrow(790, 5, 580, 115);

  }

  // Displays your reasoning paragraph
  comparisonDescription.textContent =
    category.description;

  // Displays research sources for the comparison
  updateComparisonSources(category);

}


// Returns to the individual monument explorer
function returnToMonument() {

  categorySelect.value = "";

  comparisonSection.hidden = true;
  originalDiagram.hidden = false;

  renderDiagram();
  updateSources();

}


// Opens a comparison when a category is selected
categorySelect.addEventListener(
  "change",
  showCategoryComparison
);


// Returns to the monument when another monument is selected
monumentSelect.addEventListener(
  "change",
  returnToMonument
);


// Returns to the monument when a phase is selected
phaseSelect.addEventListener(
  "change",
  returnToMonument
);


// Returns to the monument when Clear All is clicked
clearButton.addEventListener(
  "click",
  returnToMonument
);

// Resets the entire interactive explorer
clearButton.addEventListener("click", () => {

  // Resets the monument dropdown
  monumentSelect.value = "";

  // Resets the category dropdown
  categorySelect.value = "";

  // Hides the category comparison
  comparisonSection.hidden = true;
  originalDiagram.hidden = false;

  // Restores the placeholder image and clears phases
  changeMonument();

});
