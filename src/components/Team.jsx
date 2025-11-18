import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styled from "styled-components";

const Team = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  const members = [
    { name: "Shawn", image: "/members/shawn.jpg", position: "center 30%" },
    { name: "Armaan", image: "/members/armaan.jpeg" },
    { name: "Jerem", image: "/members/jerem.jpg" },
    { name: "Namrata", image: "/members/namrata.jpg" },
    { name: "Jennifer", image: "/members/jennifer.jpeg" },
    { name: "Praneet", image: "/members/praneet.jpg" },
    { name: "Pooja", image: "/members/pooja.jpg" },
    { name: "Rose", image: "/members/rose.jpg" },
    { name: "Joash", image: "/members/joash.jpg" },
    { name: "Jaden", image: "/members/jaden.jpg" },
    { name: "Jonathan", image: "/members/jonathan.jpg" },
    { name: "Denny", image: "/members/denny.jpg" },
  ];

  return (
    <section ref={containerRef} className="min-h-screen relative py-32">
      <motion.div
        style={{ opacity, y }}
        className="max-w-7xl mx-auto px-6"
      >
        <h2 className="text-6xl md:text-8xl font-extenda text-primary mb-20 text-center">
          THE TEAM
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
          {members.map((member, index) => (
            <TeamMemberCard key={index} member={member} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const TeamMemberCard = ({ member }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <button className="mail">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width={20} height={16} x={2} y={4} rx={2} />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </button>
        <div className="profile-pic">
          {member.image ? (
            <img 
              src={member.image} 
              alt={member.name}
              style={member.position ? { objectPosition: member.position } : {}}
            />
          ) : (
            <svg
              version="1.1"
              width="100%"
              height="100%"
              viewBox="0 0 500 500"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id={`grad-${member.name}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: "#AEFF00", stopOpacity: 1 }}
                  />
                  <stop
                    offset="50%"
                    style={{ stopColor: "#FF00C1", stopOpacity: 1 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: "#00F0C0", stopOpacity: 1 }}
                  />
                </linearGradient>
              </defs>
              <rect
                width="500"
                height="500"
                fill={`url(#grad-${member.name})`}
              />
            </svg>
          )}
        </div>
        <div className="bottom">
          <div className="content">
            <span className="name">{member.name}</span>
          </div>
          <div className="bottom-bottom">
            <div className="social-links-container"></div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card {
    width: 280px;
    height: 280px;
    background: #000000;
    border-radius: 32px;
    padding: 3px;
    position: relative;
    box-shadow: rgba(174, 255, 0, 0.3) 0px 70px 30px -50px;
    transition: all 0.5s ease-in-out;
  }

  .card .mail {
    position: absolute;
    right: 2rem;
    top: 1.4rem;
    background: transparent;
    border: none;
    cursor: pointer;
    z-index: 10;
  }

  .card .mail svg {
    stroke: #aeff00;
    stroke-width: 3px;
    transition: stroke 0.3s ease;
  }

  .card .mail svg:hover {
    stroke: #ff00c1;
  }

  .card .profile-pic {
    position: absolute;
    width: calc(100% - 6px);
    height: calc(100% - 6px);
    top: 3px;
    left: 3px;
    border-radius: 29px;
    z-index: 1;
    border: 0px solid #aeff00;
    overflow: hidden;
    transition: all 0.5s ease-in-out 0.2s, z-index 0.5s ease-in-out 0.2s;
  }

  .card .profile-pic img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    object-position: center center;
    transition: all 0.5s ease-in-out 0s;
  }

  .card .profile-pic svg {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    transform-origin: 45% 20%;
    transition: all 0.5s ease-in-out 0s;
  }

  .card .bottom {
    position: absolute;
    bottom: 3px;
    left: 3px;
    right: 3px;
    background: #aeff00;
    top: 80%;
    border-radius: 29px;
    z-index: 2;
    box-shadow: rgba(174, 255, 0, 0.3) 0px 5px 5px 0px inset;
    overflow: hidden;
    transition: all 0.5s cubic-bezier(0.645, 0.045, 0.355, 1) 0s;
  }

  .card .bottom .content {
    position: absolute;
    bottom: 0.5rem;
    left: 1.5rem;
    right: 1.5rem;
    height: 160px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .card .bottom .content .name {
    display: block;
    font-size: 0.9rem;
    color: #000000;
    font-weight: normal;
    font-family: "Press Start 2P", cursive;
    text-transform: uppercase;
    letter-spacing: 1px;
    text-align: center;
  }

  .card .bottom .bottom-bottom {
    position: absolute;
    bottom: 1rem;
    left: 1.5rem;
    right: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .card .bottom .bottom-bottom .social-links-container {
    display: flex;
    gap: 1rem;
  }

  .card:hover {
    border-top-left-radius: 55px;
    box-shadow: rgba(255, 0, 193, 0.5) 0px 70px 30px -50px;
  }

  .card:hover .bottom {
    top: 20%;
    border-radius: 80px 29px 29px 29px;
    background: linear-gradient(135deg, #aeff00 0%, #ff00c1 50%, #00f0c0 100%);
    transition: all 0.5s cubic-bezier(0.645, 0.045, 0.355, 1) 0.2s;
  }

  .card:hover .profile-pic {
    width: 100px;
    height: 100px;
    aspect-ratio: 1;
    top: 10px;
    left: 10px;
    border-radius: 50%;
    z-index: 3;
    border: 7px solid #aeff00;
    box-shadow: rgba(174, 255, 0, 0.3) 0px 5px 5px 0px;
    transition: all 0.5s ease-in-out, z-index 0.5s ease-in-out 0.1s;
  }
  /* Remove zoom; keep image naturally scaled inside the smaller circle */
  .card:hover .profile-pic img,
  .card:hover .profile-pic svg {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    transform: none;
    transition: none;
  }
`;

export default Team;
