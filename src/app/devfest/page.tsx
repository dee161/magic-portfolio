import { Column, Heading, Text, List, ListItem, Schema, Meta, Row } from "@once-ui-system/core";
import { baseURL, devfest, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: devfest.title,
    description: devfest.description,
    baseURL,
    path: devfest.path,
    image: `/api/og/generate?title=${encodeURIComponent(devfest.title)}`,
  });
}

export default function DevFestPage() {
  return (
    <Column maxWidth="m" gap="xl" paddingY="24" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={devfest.path}
        title={devfest.title}
        description={devfest.description}
        image={`/api/og/generate?title=${encodeURIComponent(devfest.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${devfest.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Heading variant="heading-strong-xl" align="center">
        DevFest Udaipur 2025
      </Heading>

      <Text variant="body-default-m">
        DevFest Udaipur 2025, organized by Google Developers Group Udaipur, was an
        inspiring gathering of developers, innovators, and tech enthusiasts, all
        aligned around the powerful theme:
        <br />
        🔐☁️ <strong>Building Safe, Secure &amp; Scalable Solutions with AI and
        Cloud</strong>
      </Text>

      <Text variant="body-default-m">
        The event delivered an excellent blend of learning, innovation, real-world
        use cases, and hands-on experience, making it truly impactful.
      </Text>

      <Text variant="body-default-m" weight="strong">
        📌 Event Highlights
      </Text>

      <List as="ul" gap="m">
        <ListItem>
          <strong>Frontend Beyond Frontends – GenUI with Flutter &amp; Firebase</strong> –
          Speaker: Ayush Shekhar
          <br />A fresh take on frontend development, showcasing how GenUI,
          Flutter, and Firebase are redefining modern user experiences beyond
          traditional UI boundaries.
        </ListItem>
        <ListItem>
          <strong>Building Agentic AI Workflows with Google’s ADK &amp; Gemini 3</strong> –
          Speaker: Anukriti Bansal
          <br />A clear and practical session on designing intelligent, autonomous
          workflows using agentic AI and Gemini.
        </ListItem>
        <ListItem>
          <strong>ChatYourOps: Grafana AI Agent with Gemini</strong> – Speaker:
          Niharika Dhanik
          <br />A highly practical talk demonstrating how AI can enhance
          observability and streamline DevOps workflows.
        </ListItem>
        <ListItem>
          <strong>Hands-on Workshop: Build &amp; Deploy Agentic AI Apps</strong> – Speaker:
          Prashanth Subrahmanyam
          <br />An engaging workshop focused on real-world implementation using
          Gemini CLI, ADK, and Antigravity.
        </ListItem>
        <ListItem>
          <strong>AI Beyond the Hype: Building Intelligent &amp; Inclusive Futures</strong> –
          Speaker: Vikas Bajpai
          <br />A thought-provoking session on responsible AI, emphasizing
          inclusivity and long-term impact beyond trends.
        </ListItem>
        <ListItem>
          <strong>🔍 See Ya SEO… Hello GEO!</strong> – Speaker: Indranil Chandra
          <br />An eye-opening discussion on how Generative AI is reshaping search,
          discovery, and AI-native product design.
        </ListItem>
        <ListItem>
          <strong>Sketch2Runway – Gemini in Fashion</strong> – Speaker: Nitin Tiwari
          <br />A creative, hands-on session showcasing how AI can transform
          fashion design from sketches to runway-ready concepts.
        </ListItem>
        <ListItem>
          <strong>Creating AI Apps using Google AI Intelligent Search</strong> – Speaker:
          Vranda Sharma
          <br />A comprehensive walkthrough on building scalable, cloud-native AI
          applications using intelligent search.
        </ListItem>
      </List>

      <Text variant="body-default-m">
        🙏 <strong>Gratitude</strong>
      </Text>
      <Text variant="body-default-m">
        Heartfelt thanks to GDG Udaipur, Google Developers Group, Google Developers
        Group.
      </Text>

      <Text variant="body-default-m">
        Feeling truly inspired and excited to build more with AI and Cloud 🚀
      </Text>

      <Text variant="body-default-s" onBackground="neutral-weak">
        #DevFestUdaipur2025 #GDGUdaipur #GoogleDeveloperGroups #AI #GenerativeAI #CloudComputing #DeveloperCommunity #TechCommunity #HandsOn #Workshops #Learning #Networking #Innovation #BuildWithAI #FutureTech
      </Text>

      {/* placeholder image; replace with actual file in public/images/devfest.jpg */}
      <Row horizontal="center" marginTop="l">
        <img src="/images/devfest.jpg" alt="DevFest Udaipur 2025" width="600" />
      </Row>
    </Column>
  );
}
