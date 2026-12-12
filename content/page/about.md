---
title: "About Me"
date: "2023-04-23"
author: "Ronny Trommer"
menu: topnav
weight: 1
---

> *A computer on its own never fascinated me. What fascinated me was what people could create with one, and that wonder took hold early. As a kid I spent every coin of my savings on an Amiga 500. I could read just a tiny little bit of English, had no mentor, and no one to learn from, so I learned the only way I could, one mistake at a time.*

{{< story >}}
The real magic arrived the first time I connected two computers. A null-modem cable, a modem handshake, and suddenly the machine wasn't the point at all. Connection was. That spark grew into my first BNC network, built with my brother and my neighbor. In my early twenties, around the turn of the 2000s, it became something much bigger. My friends and I started turning community halls into gaming arenas, events that grew from 40 people to more than 820. I ran cable across floors, rerouted switches when PCs refused to connect, and wrestled aging electrical systems into powering hundreds of monitors, always on a shoestring budget and an impossible deadline. The reward was never the wiring. It was the moment the room came alive.

My apprenticeship was where it all became real. I designed and built networks for small and medium companies, and that was where I learned what it means to own the full stack, from the cabling in the walls to computers, storage, and networking. Not just to build it, but to keep it running. That foundation carried me into a degree in Telecommunication and Network Engineering at the University of Applied Sciences Fulda, and then into professional network monitoring at an ISP, working in open source.

Open source taught me the same old lesson at first, one mistake at a time. But this time something was different. When I started with OpenNMS, I found people on IRC who helped me grow and answered a stranger's questions with real patience and generosity. They became friends I still admire today. Now we learned together.

Today I'm an individual contributor and advisor to the OpenNMS project. What drives me isn't the code for its own sake. It's the work that makes a genuine difference for the people who use it. I still remember both feelings, the kid alone with a manual he couldn't read, and the newcomer who was finally welcomed in, so I try to build with empathy for the next person walking through the same door.

The rooms have grown over the years, from a lone Amiga, to two cabled computers, to a hall of 820, to entire networks. But the mission has never changed. It's about technology that brings people together, and there's still no greater thrill than watching the room come alive.
{{< /story >}}

### Open source projects

{{< project-group name="OpenNMS ecosystem" color="violet" >}}
{{< project name="OpenNMS" url="https://github.com/OpenNMS/opennms" tech="Java" >}}Enterprise-grade open source network management platform{{< /project >}}
{{< project name="onmsctl" url="https://onmsctl.no42.org" tech="Rust" >}}kubectl-style command line client for OpenNMS Horizon{{< /project >}}
{{< project name="prometheus-remote-writer" url="https://labmonkeys-space.github.io/prometheus-remote-writer/" tech="Java" >}}OpenNMS plugin that writes time series to Prometheus-compatible backends{{< /project >}}
{{< project name="ansible-opennms" url="https://github.com/opennms-forge/ansible-opennms" tech="Ansible" >}}Ansible collection that deploys OpenNMS components in your infrastructure{{< /project >}}
{{< project name="netbox-opennms-plugin" url="https://github.com/no42-org/netbox-opennms-plugin" tech="Python" >}}NetBox plugin that provisions nodes into OpenNMS Horizon{{< /project >}}
{{< project name="olab" url="https://github.com/opennms-forge/olab" tech="Python" >}}Brings OpenNMS labs up on Proxmox VE, KVM or VMware vSphere from a small YAML spec{{< /project >}}
{{< project name="opennms-benchmark" url="https://github.com/opennms-forge/opennms-benchmark" tech="Python" >}}Scripts and environments for performance testing with OpenNMS{{< /project >}}
{{< project name="opennms-install" url="https://github.com/opennms-forge/opennms-install" tech="Shell" >}}Quick install script for OpenNMS on common Linux systems{{< /project >}}
{{< project name="rrdlift" url="https://github.com/no42-org/rrdlift" tech="Java" >}}Migrates OpenNMS RRDtool and JRobin history into Prometheus-compatible backends{{< /project >}}
{{< project name="stencils" url="https://github.com/opennms-forge/stencils" tech="Diagrams" >}}Isometric stencils for network diagrams{{< /project >}}
{{< /project-group >}}

{{< project-group name="Network monitoring" color="blue" >}}
{{< project name="nl6" url="https://nl6.eu" tech="Go" >}}Network load simulator for SNMP, NetFlow, IPFIX, sFlow, Syslog, gNMI, NETCONF and YANG-Push, built for load testing monitoring tools{{< /project >}}
{{< project name="Blittermib" url="https://blittermib.eu" tech="Go" >}}Web-based SNMP MIB browser{{< /project >}}
{{< project name="snmptrap-rs" url="https://github.com/no42-org/snmptrap-rs" tech="Rust" >}}Rust port of the Net-SNMP snmptrap tool with optional source IP spoofing{{< /project >}}
{{< project name="snmptune" url="https://github.com/no42-org/snmptune" tech="Go" >}}Finds the SNMP max-repetitions, max-vars-per-pdu and timeout an agent can sustain{{< /project >}}
{{< /project-group >}}

{{< project-group name="Data and analysis" color="green" >}}
{{< project name="Blitsbom" url="https://blitsbom.eu" tech="TypeScript" >}}SBOM analytics that runs without cloud or tracking{{< /project >}}
{{< project name="dn42-mmdb" url="https://github.com/no42-org/dn42-mmdb" tech="Python" >}}Builds a GeoLite2-ASN-compatible MaxMind database from the dn42 registry{{< /project >}}
{{< /project-group >}}

{{< project-group name="Just for fun" color="rainbow" >}}
{{< project name="noslides" url="https://github.com/no42-org/noslides" tech="Terminal" >}}Present live terminal demos with a runbook and talk track, no slides{{< /project >}}
{{< project name="CoolModFiles" url="https://mods.amiga.fans" tech="Amiga" >}}Web player for MOD music files{{< /project >}}
{{< project name="lcars-47" url="https://lcars-47.no42.org/" tech="Star Trek" >}}Accessible LCARS web component library and design token system{{< /project >}}
{{< project name="amiga-disk-vault" url="https://github.com/no42-org/amiga-disk-vault" tech="Amiga" >}}Self-hosted manager for Amiga ADF disk images{{< /project >}}
{{< /project-group >}}

### Contributions to other projects

{{< project-group name="Merged pull requests" color="blue" >}}
{{< project name="NetCalyx" url="https://github.com/network-analytics/NetCalyx" tech="Rust" >}}Added a Dockerfile for the collector and fixed the sample configuration{{< /project >}}
{{< project name="grafana-ansible-collection" url="https://github.com/grafana/grafana-ansible-collection" tech="Ansible" >}}Removed the retired grafana_agent and promtail roles, repaired the Molecule tests and the linting{{< /project >}}
{{< project name="Perses Helm chart" url="https://github.com/perses/helm-charts" tech="Helm" >}}Made authentication and cookie settings configurable, refactored the Kubernetes labels and kept up with new Perses versions{{< /project >}}
{{< project name="containerlab" url="https://github.com/srl-labs/containerlab" tech="Go" >}}Enabled an interface that was administratively down in the srl02 lab example{{< /project >}}
{{< project name="ktranslate" url="https://github.com/kentik/ktranslate" tech="Go" >}}Made the MaxMind download script check for a missing key and create its config directory{{< /project >}}
{{< project name="FRRouting" url="https://github.com/FRRouting/frr" tech="C" >}}Fixed the Docker-based Alpine build{{< /project >}}
{{< /project-group >}}

### Places I've worked

{{< career start="1998" >}}
{{< career-lane name="Apprenticeship" color="#e597b5" >}}
{{< career-role name="IT system engineer" from="1998" to="2000" >}}Apprenticeship at Drimalski & Partner GmbH{{< /career-role >}}
{{< /career-lane >}}
{{< career-lane name="Education" color="#cf63a6" >}}
{{< career-role name="Diplom-Inform. (HS)" from="2001" to="2006" >}}Telecommunication and Network Engineering, University of Applied Sciences Fulda{{< /career-role >}}
{{< /career-lane >}}
{{< career-lane name="Employment" color="#4f2bc4" >}}
{{< career-role name="Drimalski & Partner GmbH" from="2000" to="2004" >}}IT network infrastructure, network security and Active Directory{{< /career-role >}}
{{< career-role name="NETHINKS GmbH" from="2007" to="2010" >}}Network monitoring solutions and services with OpenNMS{{< /career-role >}}
{{< career-role name="Hochschule Fulda" from="2011" to="2015" >}}Research assistant in the Computer Science Department{{< /career-role >}}
{{< career-role name="The OpenNMS Group" from="2015" to="2022" >}}Full-time contributor, advocating for open source network monitoring{{< /career-role >}}
{{< career-role name="OpenNMS, product management" from="2022" to="2023" >}}Subject-matter expert for network monitoring and performance management{{< /career-role >}}
{{< career-role name="Individual contributor and strategic technical advisor" from="2023" to="today" >}}Supporting strategic partners and stakeholders{{< /career-role >}}
{{< /career-lane >}}
{{< career-lane name="Freelancer" color="#9b36b8" >}}
{{< career-role name="OpenNMS advocate" from="2010" to="2015" >}}Freelance work around the open source network monitoring platform OpenNMS{{< /career-role >}}
{{< /career-lane >}}
{{< /career >}}

### Timeline

{{< timeline legend="true" >}}
{{< event cat="work" year="Today" range="since 2023" title="Individual contributor and strategic technical advisor" current="true" aside="Key areas of contribution" >}}
Individual contributor and technical advisor for the open source network monitoring platform OpenNMS Horizon/Meridian. I shape the product, contribute to its engineering, and work with strategic partners and the community.
---
* **Product strategy:** turning customer and partner requirements into roadmap priorities and product opportunities
* **Platform engineering:** hands-on work on the development and architecture of the OpenNMS platform
* **Developer experience:** designing and building tools that help engineers solve hard network monitoring problems
* **Strategic partnerships:** technical guidance for key partners and stakeholders, and keeping the work with them aligned
* **Open source community:** engagement, knowledge sharing and moderation in the [OpenNMS Discourse](https://opennms.discourse.group) community
{{< /event >}}
{{< event cat="talk" year="2024" title="Netflow mit OpenNMS" >}}openITCOCKPIT Monitoring Summit 2024, Fulda. [Slides](https://speakerdeck.com/indigo/netflow-mit-opennms){{< /event >}}
{{< event cat="publication" year="2023" range="September" title="OpenNMS Horizon and Flows" tag="Article" >}}[ADMIN-Magazine Issue 77](https://www.admin-magazine.com/Archive/2023/77){{< /event >}}
{{< event cat="publication" year="2023" range="May" title="Fischen im Fluss, Mehr Durchblick im Netzwerk mit OpenNMS Horizon und Flows" tag="Article" >}}[Linux Magazin](https://www.linux-magazin.de/magazine/2023/05/){{< /event >}}
{{< event cat="volunteering" year="2023" title="Mentor, HHN Barcamp" >}}[Green IT & Nachhaltigkeit](https://www.hs-heilbronn.de/de/nicole.ondrusch/innovative-lehre/barcamp){{< /event >}}
{{< event cat="volunteering" year="2023" title="Mentor, HHN Barcamp" >}}[KI](https://www.hs-heilbronn.de/de/nicole.ondrusch/innovative-lehre/barcamp) with [KI Salon](https://www.ki-salon.net/) at Heilbronn University of Applied Sciences{{< /event >}}
{{< event cat="work" year="2022" range="to 2023" title="Product management at OpenNMS" >}}Subject-matter expert for network monitoring and performance management{{< /event >}}
{{< event cat="talk" year="2018" title="Docker - Hello Ground!" >}}OpenNMS User Conference Europe 2018, Munich. [Slides](https://speakerdeck.com/indigo/docker-hello-ground){{< /event >}}
{{< event cat="talk" year="2017" title="Another year with OpenNMS" >}}OSMC 2017, Nuremberg. [Slides](https://speakerdeck.com/indigo/osmc-2017-another-year-with-opennms){{< /event >}}
{{< event cat="work" year="2015" range="to 2022" title="The OpenNMS Group" url="https://www.opennms.com" >}}Full-time contributor, advocating for open source network monitoring solutions{{< /event >}}
{{< event cat="publication" year="2015" title="AEQUO: Enhancing the Energy Efficiency in Private Clouds Using Compute and Network Power Management Functions" tag="Paper" >}}[International Journal on Advances in Internet Technology, vol. 8](https://www.iariajournals.org/internet_technology/inttech_v8_n12_2015_paged.pdf){{< /event >}}
{{< event cat="publication" year="2015" title="Energieverbrauch von Live-Migrationen in OpenStack-basierten Private-Cloud-Umgebungen" tag="Paper" >}}[8. DFN-Forum Kommunikationstechnologien, Lübeck](https://www.researchgate.net/publication/331802641_Energieverbrauch_von_Live-Migrationen_in_OpenStack-basierten_Private-Cloud-Umgebungen){{< /event >}}
{{< event cat="talk" year="2015" title="OpenNMS meets Grafana" >}}OpenNMS User Conference Europe 2015, Fulda. [Slides](https://speakerdeck.com/indigo/opennms-meets-grafana){{< /event >}}
{{< event cat="talk" year="2015" title="We don't need no documentation" >}}OpenNMS User Conference Europe 2015, Fulda. [Slides](https://speakerdeck.com/indigo/we-dont-need-no-documentation){{< /event >}}
{{< event cat="talk" year="2015" title="Introduction to OpenNMS" >}}2nd SIG-NOC meeting and DDoS Mitigation Workshop, Vienna. [Slides](https://speakerdeck.com/indigo/introduction-to-opennms){{< /event >}}
{{< event cat="talk" year="2015" title="Workflow for documentation in Open Source projects" >}}Chemnitzer Linux-Tage 2015. [Slides](https://speakerdeck.com/indigo/workflow-for-documentation-in-open-source-projects){{< /event >}}
{{< event cat="publication" year="2014" range="March" title="OCS Integration mit OpenNMS" tag="Article" >}}[ADMIN-Magazin](https://www.admin-magazin.de/Das-Heft/2014/03/OCS-Informationen-in-die-Ueberwachung-mit-OpenNMS-integrieren/(language)/ger-DE){{< /event >}}
{{< event cat="talk" year="2014" title="VMware and OpenNMS in Real World" >}}OpenNMS User Conference Europe 2014, Southampton. [Slides](https://speakerdeck.com/indigo/vmware-and-opennms-in-real-world){{< /event >}}
{{< event cat="publication" year="2013" range="May" title="X-rayed: VMware monitoring with OpenNMS" tag="Article" >}}[Linux Magazine](https://www.linux-magazine.com/Issues/2013/150/VMware-Monitoring){{< /event >}}
{{< event cat="publication" year="2013" range="February" title="Durchleuchtet: VMware-Monitoring mit OpenNMS" tag="Article" >}}[ADMIN-Magazin](https://www.admin-magazin.de/Das-Heft/2013/02){{< /event >}}
{{< event cat="talk" year="2013" title="Make the net work" >}}GUUG Frühjahrsfachgespräch 2013, Frankfurt. [Slides](https://speakerdeck.com/indigo/make-the-net-work){{< /event >}}
{{< event cat="talk" year="2013" title="Run Your Own Fucking Infrastructure" >}}Talk for students, University of Applied Sciences Fulda. [Slides](https://speakerdeck.com/indigo/run-your-own-fucking-infrastructure){{< /event >}}
{{< event cat="volunteering" year="2013" title="Mentor, Google Summer of Code" >}}[GSoC 2013](https://www.google-melange.com/archive/gsoc/2013/orgs/opennms/projects/jwhite.html): Distribute an instance of OpenNMS across different physical machines to improve availability and scalability{{< /event >}}
{{< event cat="publication" year="2012" range="July" title="Monitoring VMware-based Virtual Infrastructures with OpenNMS" tag="Paper" >}}[8th CSECS Boston University](https://web.archive.org/web/20201023/https://wiki.opennms.org/documentation/CSECS2012-Pape-Trommer.pdf){{< /event >}}
{{< event cat="talk" year="2012" title="OpenNMS and JasperReport integration" >}}OpenNMS User Conference Europe 2012, Fulda. [Slides](https://speakerdeck.com/indigo/opennms-and-jasperreport-integration){{< /event >}}
{{< event cat="talk" year="2012" title="Monitoring Virtualization Infrastructure with OpenNMS" >}}CSECS 2012, Boston University. [Slides](https://speakerdeck.com/indigo/monitoring-virtualization-infrastructure-with-opennms){{< /event >}}
{{< event cat="talk" year="2012" title="Monitoring Virtualization Infrastructure with OpenNMS" >}}OpenNMS User Conference Americas 2012, Minneapolis. [Slides](https://speakerdeck.com/indigo/monitoring-virtualization-infrastructure-with-opennms-1){{< /event >}}
{{< event cat="talk" year="2012" title="Who Pulls the Strings?" >}}FOSDEM 2012, configuration management devroom. [Slides](https://speakerdeck.com/indigo/who-pulls-the-strings){{< /event >}}
{{< event cat="talk" year="2012" title="JasperReporting" >}}Web developer meeting, Fulda. [Slides](https://speakerdeck.com/indigo/jasperreporting){{< /event >}}
{{< event cat="volunteering" year="2012" title="Mentor, Google Summer of Code" >}}[GSoC 2012](https://www.google-melange.com/archive/gsoc/2012/orgs/opennms/projects/fooker.html): Integration of Flume and ElasticSearch to analyze big log data{{< /event >}}
{{< event cat="work" year="2011" range="to 2015" title="Hochschule Fulda" url="https://www.hs-fulda.de" >}}Research assistant in the Computer Science Department{{< /event >}}
{{< event cat="talk" year="2011" title="OpenNMS Provisioning" >}}OSMC 2011, Nuremberg. [Slides](https://speakerdeck.com/indigo/opennms-provisioning){{< /event >}}
{{< event cat="talk" year="2011" title="F*** yourself with GIT" >}}Night of Projects 2011, University of Applied Sciences Fulda. [Slides](https://speakerdeck.com/indigo/f-yourself-with-git){{< /event >}}
{{< event cat="work" year="2010" range="to 2015" title="Freelance" >}}Advocate for the open source network monitoring platform OpenNMS{{< /event >}}
{{< event cat="publication" year="2010" range="June" title="OpenNMS – Netzwerkmanagement mit freier Software" tag="Book" >}}[dpunkt Verlag](https://dpunkt.de/produkt/opennms/){{< /event >}}
{{< event cat="talk" year="2010" title="OpenNMS Kickstart" >}}OSMC 2010, Nuremberg. [Slides](https://speakerdeck.com/indigo/opennms-kickstart){{< /event >}}
{{< event cat="talk" year="2010" title="OpenNMS meets JasperReports" >}}OpenNMS User Conference 2010, Frankfurt. [Slides](https://speakerdeck.com/indigo/opennms-meets-jasperreports){{< /event >}}
{{< event cat="talk" year="2010" title="OpenNMS WTF?" >}}Night of Projects 2010, University of Applied Sciences Fulda. [Slides](https://speakerdeck.com/indigo/opennms-wtf){{< /event >}}
{{< event cat="talk" year="2010" title="From 1 to 1000 Nodes" >}}SwiNOG 21, Bern. [Slides](https://speakerdeck.com/indigo/from-1-to-1000-nodes){{< /event >}}
{{< event cat="volunteering" year="2010" title="Elected as an OpenNMS OGP" >}}Commit access to the source tree and a seat at the OpenNMS DevJam{{< /event >}}
{{< event cat="volunteering" year="2010" title="Co-founder, OpenNMS Foundation Europe e.V." >}}{{< /event >}}
{{< event cat="volunteering" year="2010" title="Co-founder, Magrathea Laboratories e.V." >}}Hacker space [Magrathea Laboratories](https://maglab.space){{< /event >}}
{{< event cat="publication" year="2009" range="May" title="Rundumkontrolle – Enterprise-Netzwerk-Management mit OpenNMS" tag="Article" >}}[iX](https://web.archive.org/web/20200925/https://shop.heise.de/katalog/rundumkontrolle){{< /event >}}
{{< event cat="talk" year="2009" title="OpenNMS Reporting Enhancement" >}}First OpenNMS User Conference, Frankfurt. [Slides](https://speakerdeck.com/indigo/opennms-reporting-enhancement){{< /event >}}
{{< event cat="volunteering" year="2009" range="to 2018" title="OpenNMS User Conference Europe" >}}Event coordinator and speaker at the annual OUCE{{< /event >}}
{{< event cat="work" year="2007" range="to 2010" title="NETHINKS GmbH" url="https://nethinks.com" >}}Building network monitoring solutions and services with OpenNMS and other open source monitoring tools{{< /event >}}
{{< event cat="education" year="2001" range="to 2006" title="Diplom-Inform. (HS)" >}}University of Applied Sciences in Fulda, Telecommunication / Network Engineering. Dissertation about outsourcing of network monitoring functions.{{< /event >}}
{{< event cat="work" year="2001" range="January to October" title="Military service" >}}Bundeswehr, administrative department of a rocket artillery battalion in Walldürn{{< /event >}}
{{< event cat="education" year="2000" range="to 2001" title="IT system engineer" >}}Industry certifications around network security and network design{{< /event >}}
{{< event cat="volunteering" year="2000" title="Co-founder, MCL2k" >}}Organizing LAN parties up to 828 people{{< /event >}}
{{< event cat="work" year="1998" range="to 2004" title="Drimalski & Partner GmbH" url="https://www.drimalski.de" >}}Designing and implementing IT network infrastructure, network security, and Microsoft Active Directory environments{{< /event >}}
{{< event cat="education" year="1998" range="to 2000" title="Apprenticeship" >}}IT system engineer{{< /event >}}
{{< /timeline >}}

### Research and teaching

{{< cards >}}
{{< card title="Research assistant" meta="2011 to 2015" tags="Energy efficiency, Private clouds, OpenStack, VMware monitoring" >}}
Computer Science department at University of Applied Sciences Fulda.

* [AEQUO: Enhancing the Energy Efficiency in Private Clouds Using Compute and Network Power Management Functions](https://www.iariajournals.org/internet_technology/inttech_v8_n12_2015_paged.pdf)
* [Energieverbrauch von Live-Migrationen in OpenStack-basierten Private-Cloud-Umgebungen](https://www.researchgate.net/publication/331802641_Energieverbrauch_von_Live-Migrationen_in_OpenStack-basierten_Private-Cloud-Umgebungen)
* [Monitoring VMware-based Virtual Infrastructures with OpenNMS](https://www.researchgate.net/publication/256481955_Monitoring_VMware-based_Virtual_Infrastructures_with_OpenNMS)
{{< /card >}}
{{< card title="Lecturer" meta="2011 to 2015" tags="Distributed systems, Network communication, Network and system monitoring, Configuration management, Cisco IP telephony, CCNA" >}}Computer Science department at University of Applied Sciences Fulda. Volunteered in lab documentation for the CCNP course program.{{< /card >}}
{{< /cards >}}
