import Section from "../layout/Section";
import Container from "../layout/Container";

const TrustStats = () => {
  return (
    <Section>
      <Container>
        <div className="grid grid-cols-3 gap-8 text-center">
          <div>
            <h2 className="text-3xl font-semibold">120+</h2>
            <p className="text-white/60">Projects</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">50+</h2>
            <p className="text-white/60">Clients</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">5 Years</h2>
            <p className="text-white/60">Experience</p>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default TrustStats;