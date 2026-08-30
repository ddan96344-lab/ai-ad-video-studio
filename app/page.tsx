"use client";

import { ChangeEvent, useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState<"en" | "am">("en");
  const [image, setImage] = useState<string | null>(null);
  const [product, setProduct] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const t =
    language === "en"
      ? {
          title: "AdMotion AI",
          subtitle: "AI Video Advertising Studio",
          upload: "Upload your image",
          uploadHint: "Choose one product or service image",
          product: "Product / Service",
          productHint: "Example: Luxury apartment",
          description: "Advertisement description",
          descriptionHint: "Describe what you want your video to say...",
          generate: "Generate AI Video",
          generating: "Creating your video...",
          language: "Language",
          result: "Your video will appear here",
        }
      : {
          title: "AdMotion AI",
          subtitle: "የAI ቪዲዮ ማስታወቂያ ስቱዲዮ",
          upload: "ምስልዎን ይጫኑ",
          uploadHint: "የምርት ወይም የአገልግሎት አንድ ምስል ይምረጡ",
          product: "ምርት / አገልግሎት",
          productHint: "ምሳሌ፦ ዘመናዊ አፓርታማ",
          description: "የማስታወቂያ መግለጫ",
          descriptionHint: "ቪዲዮው ምን እንዲል እንደሚፈልጉ ይግለጹ...",
          generate: "AI ቪዲዮ ፍጠር",
          generating: "ቪዲዮዎ እየተሰራ ነው...",
          language: "ቋንቋ",
          result: "ቪዲዮዎ እዚህ ይታያል",
        };

  function handleImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result as string);
    };

    reader.readAsDataURL(file);
  }

  async function generateVideo() {
    if (!image) {
      setMessage(
        language === "en"
          ? "Please upload an image first."
          : "እባክዎ መጀመሪያ ምስል ይጫኑ።"
      );
      return;
    }

    if (!product.trim()) {
      setMessage(
        language === "en"
          ? "Please enter your product or service."
          : "እባክዎ ምርትዎን ወይም አገልግሎትዎን ያስገቡ።"
      );
      return;
    }

    setLoading(true);
    setMessage("");

    // Backend/API will be connected in the next step.
    setTimeout(() => {
      setLoading(false);
      setMessage(
        language === "en"
          ? "Your AI video request is ready. Backend connection will be added next."
          : "የAI ቪዲዮ ጥያቄዎ ተዘጋጅቷል። Backend በቀጣይ እንገናኘዋለን።"
      );
    }, 1200);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top right, #183b68 0, #07111f 38%, #020712 100%)",
        color: "#ffffff",
        fontFamily: "Arial, sans-serif",
        padding: "24px 16px 50px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 15,
            marginBottom: 30,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-1px",
              }}
            >
              <span style={{ color: "#42a5ff" }}>AdMotion</span> AI
            </div>

            <div style={{ color: "#9db0c7", marginTop: 5 }}>
              {t.subtitle}
            </div>
          </div>

          <div>
            <div
              style={{
                color: "#91a5bd",
                fontSize: 12,
                marginBottom: 5,
                textAlign: "right",
              }}
            >
              {t.language}
            </div>

            <button
              onClick={() =>
                setLanguage(language === "en" ? "am" : "en")
              }
              style={{
                border: "1px solid #315171",
                background: "#0d1d30",
                color: "#fff",
                borderRadius: 10,
                padding: "10px 14px",
                fontWeight: 700,
              }}
            >
              {language === "en" ? "አማርኛ" : "English"}
            </button>
          </div>
        </header>

        {/* Main Card */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
          }}
        >
          {/* Left */}
          <div
            style={{
              background: "rgba(10, 25, 43, 0.92)",
              border: "1px solid #203b59",
              borderRadius: 22,
              padding: 22,
              boxShadow: "0 20px 60px rgba(0,0,0,.3)",
            }}
          >
            <h1 style={{ fontSize: 25, margin: "0 0 8px" }}>
              {t.title}
            </h1>

            <p style={{ color: "#91a5bd", marginTop: 0 }}>
              {language === "en"
                ? "Turn one image into a professional advertising video."
                : "አንድ ምስልን ወደ ፕሮፌሽናል የማስታወቂያ ቪዲዮ ይቀይሩ።"}
            </p>

            {/* Upload */}
            <label
              style={{
                display: "block",
                border: "2px dashed #315b82",
                borderRadius: 18,
                padding: 18,
                marginTop: 20,
                cursor: "pointer",
                background: "#081827",
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  color: "#42a5ff",
                  fontSize: 42,
                }}
              >
                +
              </div>

              <div
                style={{
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: 17,
                }}
              >
                {t.upload}
              </div>

              <div
                style={{
                  textAlign: "center",
                  color: "#849ab2",
                  fontSize: 13,
                  marginTop: 5,
                }}
              >
                {t.uploadHint}
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                style={{ display: "none" }}
              />
            </label>

            {image && (
              <div
                style={{
                  marginTop: 15,
                  borderRadius: 16,
                  overflow: "hidden",
                  border: "1px solid #315171",
                }}
              >
                <img
                  src={image}
                  alt="Uploaded product"
                  style={{
                    width: "100%",
                    display: "block",
                    maxHeight: 320,
                    objectFit: "cover",
                  }}
                />
              </div>
            )}

            {/* Product */}
            <label
              style={{
                display: "block",
                marginTop: 20,
                marginBottom: 8,
                fontWeight: 700,
              }}
            >
              {t.product}
            </label>

            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder={t.productHint}
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: 14,
                borderRadius: 12,
                border: "1px solid #315171",
                background: "#061321",
                color: "#fff",
                outline: "none",
              }}
            />

            {/* Description */}
            <label
              style={{
                display: "block",
                marginTop: 18,
                marginBottom: 8,
                fontWeight: 700,
              }}
            >
              {t.description}
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.descriptionHint}
              rows={5}
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: 14,
                borderRadius: 12,
                border: "1px solid #315171",
                background: "#061321",
                color: "#fff",
                resize: "vertical",
                outline: "none",
              }}
            />

            <button
              onClick={generateVideo}
              disabled={loading}
              style={{
                width: "100%",
                marginTop: 20,
                padding: 16,
                border: 0,
                borderRadius: 13,
                background: loading
                  ? "#315171"
                  : "linear-gradient(90deg, #1688ff, #42b4ff)",
                color: "#fff",
                fontSize: 17,
                fontWeight: 800,
                cursor: loading ? "wait" : "pointer",
                boxShadow: "0 8px 25px rgba(20,140,255,.25)",
              }}
            >
              {loading ? t.generating : t.generate}
            </button>

            {message && (
              <div
                style={{
                  marginTop: 14,
                  padding: 12,
                  borderRadius: 10,
                  background: "#0c243b",
                  color: "#9dccff",
                  fontSize: 14,
                }}
              >
                {message}
              </div>
            )}
          </div>

          {/* Right */}
          <div
            style={{
              background:
                "linear-gradient(145deg, rgba(17,38,62,.95), rgba(5,14,25,.95))",
              border: "1px solid #203b59",
              borderRadius: 22,
              padding: 22,
              minHeight: 560,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h2 style={{ margin: 0, fontSize: 20 }}>
                {language === "en" ? "Video Preview" : "የቪዲዮ ቅድመ እይታ"}
              </h2>

              <span
                style={{
                  background: "#0d2d4b",
                  color: "#62baff",
                  padding: "6px 10px",
                  borderRadius: 20,
                  fontSize: 12,
                }}
              >
                AI
              </span>
            </div>

            <div
              style={{
                flex: 1,
                marginTop: 20,
                borderRadius: 18,
                border: "1px solid #244663",
                background:
                  "linear-gradient(145deg,#071522,#0c2034)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 430,
                textAlign: "center",
                padding: 20,
              }}
            >
              <div>
                <div style={{ fontSize: 50, marginBottom: 15 }}>▶</div>

                <div
                  style={{
                    color: "#91a5bd",
                    fontSize: 15,
                  }}
                >
                  {t.result}
                </div>

                <div
                  style={{
                    color: "#506a84",
                    fontSize: 12,
                    marginTop: 8,
                  }}
                >
                  16:9 • HD • AI Generated
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer
          style={{
            textAlign: "center",
            color: "#526a82",
            fontSize: 12,
            marginTop: 25,
          }}
        >
          AdMotion AI • English / አማርኛ • Professional AI Advertising
        </footer>
      </div>
    </main>
  );
    }
