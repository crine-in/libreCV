import { NextRequest, NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import { Resume } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const { resume } = (await req.json()) as { resume: Resume };

    if (!resume || !resume.content) {
      return NextResponse.json(
        { error: "Invalid resume data structure." },
        { status: 400 }
      );
    }

    const { content, themeConfig, sectionOrder } = resume;
    const templateSlug = resume.templateSlug || "minimal";

    // Resolve font styles
    let fontRegular = "Helvetica";
    let fontBold = "Helvetica-Bold";
    let fontItalic = "Helvetica-Oblique";

    if (themeConfig?.fontFamily === "serif") {
      fontRegular = "Times-Roman";
      fontBold = "Times-Bold";
      fontItalic = "Times-Italic";
    } else if (themeConfig?.fontFamily === "mono") {
      fontRegular = "Courier";
      fontBold = "Courier-Bold";
      fontItalic = "Courier-Oblique";
    }

    // Resolve spacing & margins
    const spacing = themeConfig?.layoutSpacing || "normal";
    let margin = 54; // 0.75 in
    let lineGapValue = 2;

    if (spacing === "compact") {
      margin = 36; // 0.5 in
      lineGapValue = 1;
    } else if (spacing === "loose") {
      margin = 72; // 1.0 in
      lineGapValue = 3;
    }

    // Resolve font sizes
    const sizeType = themeConfig?.fontSize || "medium";
    let sizeTitle = 20;
    let sizeSubtitle = 11;
    let sizeHeader = 11.5;
    let sizeBody = 9.5;
    let sizeMeta = 8.5;

    if (sizeType === "small") {
      sizeTitle = 17;
      sizeSubtitle = 10;
      sizeHeader = 10.5;
      sizeBody = 8.5;
      sizeMeta = 7.5;
    } else if (sizeType === "large") {
      sizeTitle = 23;
      sizeSubtitle = 12;
      sizeHeader = 12.5;
      sizeBody = 10.5;
      sizeMeta = 9.5;
    }

    // Colors
    const primaryColor = themeConfig?.primaryColor || "#0f766e";
    const textColor = "#1f2937"; // Dark gray body text
    const grayColor = "#4b5563"; // Medium gray meta text
    const dividerColor = "#e5e7eb"; // Light gray divider line

    // Create the PDF in-memory buffer using PDFKit
    const buffer = await new Promise<Buffer>((resolve, reject) => {
      const chunks: any[] = [];
      const doc = new PDFDocument({
        size: "LETTER",
        margins: { top: margin, bottom: margin, left: margin, right: margin },
        bufferPages: true,
      });

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", (err) => reject(err));

      // Draw top colored solid bar on every page
      const drawTopBar = (page = doc.page) => {
        doc.rect(0, 0, page.width, 6)
           .fill(primaryColor);
      };

      // Draw on first page
      drawTopBar();

      // Listen for page addition
      doc.on("pageAdded", (page) => {
        drawTopBar(page);
      });

      // Page boundary validation helper to prevent orphan titles
      const ensureSpace = (neededHeight: number) => {
        if (doc.y + neededHeight > doc.page.height - margin) {
          doc.addPage();
        }
      };

      // Helper to draw clean section headers matching template styles
      const drawSectionHeader = (title: string, w = doc.page.width - 2 * margin, lx = margin) => {
        ensureSpace(45);
        doc.moveDown(0.8);

        if (templateSlug === "developer") {
          // Monospace comment style
          doc.fillColor(grayColor)
             .font(fontRegular === "Courier" ? "Courier-Bold" : fontBold)
             .fontSize(sizeHeader - 0.5)
             .text(`// ${title.toUpperCase()}`, lx, doc.y);
          
          const currentY = doc.y + 2;
          doc.strokeColor(dividerColor)
             .lineWidth(0.8)
             .moveTo(lx, currentY)
             .lineTo(lx + w, currentY)
             .stroke();
          doc.moveDown(0.5);
        } else if (templateSlug === "corporate") {
          // Left-border accent pill style
          const currentY = doc.y + 2;
          doc.strokeColor(primaryColor)
             .lineWidth(3.5)
             .moveTo(lx, currentY)
             .lineTo(lx, currentY + 12)
             .stroke();
          
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeHeader)
             .text(title.toUpperCase(), lx + 8, currentY - 1);
          doc.moveDown(0.6);
        } else if (templateSlug === "creative") {
          // Creative dotted/accent bottom border style
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeHeader)
             .text(title.toUpperCase(), lx, doc.y, { characterSpacing: 1 });
          
          const currentY = doc.y + 3;
          doc.strokeColor(dividerColor)
             .lineWidth(1)
             .moveTo(lx, currentY)
             .lineTo(lx + w, currentY)
             .stroke();
          doc.moveDown(0.5);
        } else if (templateSlug === "startup") {
          // Accent pill block next to title style
          const currentY = doc.y + 3;
          doc.rect(lx, currentY, 5, 11)
             .fill(primaryColor);
          
          doc.fillColor("#4b5563") // gray-600
             .font(fontBold)
             .fontSize(sizeHeader - 0.5)
             .text(title.toUpperCase(), lx + 10, currentY - 1);
          doc.moveDown(0.6);
        } else {
          // Minimal style
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeHeader)
             .text(title.toUpperCase(), lx, doc.y, { characterSpacing: 1 });
          
          const currentY = doc.y + 2;
          doc.strokeColor(dividerColor)
             .lineWidth(0.8)
             .moveTo(lx, currentY)
             .lineTo(lx + w, currentY)
             .stroke();
          doc.moveDown(0.5);
        }
      };

      // ----------------------------------------------------
      // SECTION RENDER IMPLEMENTATIONS
      // ----------------------------------------------------

      const renderPersonalHeader = (w = doc.page.width - 2 * margin, lx = margin) => {
        if (!content.personal) return;
        const personal = content.personal;

        if (templateSlug === "minimal") {
          // Centered Name
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeTitle)
             .text(personal.fullName || "Your Full Name", lx, doc.y, { align: "center", width: w });
          doc.moveDown(0.2);

          // Job Title
          if (personal.title) {
            doc.fillColor(grayColor)
               .font(fontRegular)
               .fontSize(sizeSubtitle)
               .text(personal.title, lx, doc.y, { align: "center", width: w });
            doc.moveDown(0.3);
          }

          // Contact Details line
          const contactParts = [];
          if (personal.email) contactParts.push(personal.email);
          if (personal.phone) contactParts.push(personal.phone);
          if (personal.location) contactParts.push(personal.location);
          if (personal.website) contactParts.push(personal.website.replace(/^https?:\/\//, ""));
          if (personal.linkedin) contactParts.push(personal.linkedin);
          if (personal.github) contactParts.push(personal.github);

          if (contactParts.length > 0) {
            doc.fillColor(textColor)
               .font(fontRegular)
               .fontSize(sizeMeta)
               .text(contactParts.join("  |  "), lx, doc.y, { align: "center", width: w });
            doc.moveDown(0.6);
          }

          // Summary
          if (personal.summary) {
            ensureSpace(50);
            doc.fillColor(textColor)
               .font(fontRegular)
               .fontSize(sizeBody)
               .text(personal.summary, lx, doc.y, {
                 width: w,
                 align: "justify",
                 lineGap: lineGapValue,
               });
            doc.moveDown(0.4);
          }
        } 
        else if (templateSlug === "developer") {
          const startY = doc.y;
          // Left-aligned name & title
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeTitle)
             .text(personal.fullName || "Your Full Name", lx, startY, { width: w * 0.55 });
          
          if (personal.title) {
            doc.moveDown(0.2);
            doc.fillColor(grayColor)
               .font(fontRegular)
               .fontSize(sizeSubtitle)
               .text(personal.title, lx, doc.y, { width: w * 0.55 });
          }
          const leftEndY = doc.y;

          // Right-aligned contact info (Courier)
          doc.y = startY;
          const contactParts = [];
          if (personal.email) contactParts.push(personal.email);
          if (personal.phone) contactParts.push(personal.phone);
          if (personal.location) contactParts.push(personal.location);
          if (personal.website) contactParts.push(personal.website.replace(/^https?:\/\//, ""));
          if (personal.linkedin) contactParts.push(personal.linkedin);
          if (personal.github) contactParts.push(personal.github);

          contactParts.forEach((part) => {
            doc.fillColor(textColor)
               .font("Courier")
               .fontSize(sizeMeta - 0.5)
               .text(part, lx + w * 0.55, doc.y, { width: w * 0.45, align: "right" });
          });
          const rightEndY = doc.y;

          doc.y = Math.max(leftEndY, rightEndY) + 12;

          // Summary
          if (personal.summary) {
            ensureSpace(50);
            doc.fillColor(textColor)
               .font(fontRegular)
               .fontSize(sizeBody)
               .text(personal.summary, lx, doc.y, {
                 width: w,
                 align: "justify",
                 lineGap: lineGapValue,
               });
            doc.moveDown(0.4);
          }
        }
        else if (templateSlug === "corporate") {
          // Centered corporate symmetric layout
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeTitle)
             .text((personal.fullName || "Your Full Name").toUpperCase(), lx, doc.y, { align: "center", width: w, characterSpacing: 0.5 });
          doc.moveDown(0.25);

          if (personal.title) {
            doc.fillColor(grayColor)
               .font(fontBold)
               .fontSize(sizeSubtitle - 1)
               .text(personal.title.toUpperCase(), lx, doc.y, { align: "center", width: w, characterSpacing: 1 });
            doc.moveDown(0.3);
          }

          // Contact Details line with corporate labels
          const contactParts = [];
          if (personal.email) contactParts.push(`EMAIL: ${personal.email}`);
          if (personal.phone) contactParts.push(`TEL: ${personal.phone}`);
          if (personal.location) contactParts.push(`LOC: ${personal.location}`);
          if (personal.website) contactParts.push(`WEB: ${personal.website.replace(/^https?:\/\//, "")}`);
          if (personal.linkedin) contactParts.push(`LINKEDIN: ${personal.linkedin}`);
          if (personal.github) contactParts.push(`GITHUB: ${personal.github}`);

          if (contactParts.length > 0) {
            doc.fillColor(textColor)
               .font(fontBold)
               .fontSize(sizeMeta - 1)
               .text(contactParts.join("   |   "), lx, doc.y, { align: "center", width: w });
            doc.moveDown(0.5);
          }

          // Summary
          if (personal.summary) {
            ensureSpace(50);
            doc.fillColor(textColor)
               .font(fontRegular)
               .fontSize(sizeBody)
               .text(personal.summary, lx, doc.y, {
                 width: w,
                 align: "justify",
                 lineGap: lineGapValue,
               });
            doc.moveDown(0.4);
          }

          // Symmetrical line
          doc.strokeColor("#1f2937")
             .lineWidth(1.5)
             .moveTo(lx, doc.y + 4)
             .lineTo(lx + w, doc.y + 4)
             .stroke();
          doc.y += 12;
        }
        else if (templateSlug === "creative") {
          const startY = doc.y;
          // Left: Name, Title, and Summary
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeTitle + 3)
             .text(personal.fullName || "Your Full Name", lx, startY, { width: w * 0.6 });
          
          doc.moveDown(0.2);
          doc.fillColor(grayColor)
             .font(fontBold)
             .fontSize(sizeSubtitle)
             .text((personal.title || "Job Title / Sector").toUpperCase(), lx, doc.y, { width: w * 0.6, characterSpacing: 0.5 });
          
          if (personal.summary) {
            doc.moveDown(0.4);
            doc.fillColor(textColor)
               .font(fontRegular)
               .fontSize(sizeBody)
               .text(personal.summary, lx, doc.y, { width: w * 0.6, align: "justify", lineGap: lineGapValue });
          }
          const leftEndY = doc.y;

          // Right: Shaded Contact Box
          doc.y = startY;
          const boxX = lx + w * 0.64;
          const boxWidth = w * 0.36;
          const boxHeight = 115;

          // Draw rounded gray background box
          doc.roundedRect(boxX, startY, boxWidth, boxHeight, 6)
             .fillAndStroke("#fafafa", "#e4e4e7"); // bg-zinc-50, border-zinc-200

          doc.fillColor(textColor).font(fontBold).fontSize(sizeMeta - 0.5);
          let itemY = startY + 10;
          const writeContact = (text: string) => {
            doc.text(text, boxX + 10, itemY, { width: boxWidth - 20, lineBreak: true });
            itemY = doc.y + 4;
          };

          if (personal.email) writeContact(personal.email);
          if (personal.phone) writeContact(personal.phone);
          if (personal.location) writeContact(personal.location);
          if (personal.website) writeContact(personal.website.replace(/^https?:\/\//, ""));
          if (personal.linkedin) writeContact(personal.linkedin);
          if (personal.github) writeContact(personal.github);

          doc.y = Math.max(leftEndY, startY + boxHeight) + 15;
        }
        else if (templateSlug === "startup") {
          const startY = doc.y;
          // Left: Name & Title
          doc.fillColor(primaryColor)
             .font(fontBold)
             .fontSize(sizeTitle + 2)
             .text(personal.fullName || "Your Full Name", lx, startY, { width: w * 0.6 });
          
          doc.moveDown(0.2);
          doc.fillColor(grayColor)
               .font(fontBold)
               .fontSize(sizeSubtitle)
               .text((personal.title || "Job Title").toUpperCase(), lx, doc.y, { width: w * 0.6 });
          const leftEndY = doc.y;

          // Right: Contact info list & pill tags
          doc.y = startY;
          const rightX = lx + w * 0.6;
          const rightWidth = w * 0.4;
          
          if (personal.email) doc.fillColor(textColor).font(fontRegular).fontSize(sizeMeta).text(personal.email, rightX, doc.y, { align: "right", width: rightWidth });
          if (personal.phone) doc.text(personal.phone, rightX, doc.y, { align: "right", width: rightWidth });
          if (personal.location) doc.text(personal.location, rightX, doc.y, { align: "right", width: rightWidth });
          if (personal.website) doc.text(personal.website.replace(/^https?:\/\//, ""), rightX, doc.y, { align: "right", width: rightWidth });
          
          // Draw social tags below
          let tagX = lx + w;
          doc.font(fontBold).fontSize(sizeMeta - 1.5);
          
          const drawSocialTag = (text: string) => {
            const textWidth = doc.widthOfString(text) + 10;
            tagX -= textWidth;
            doc.roundedRect(tagX, doc.y + 4, textWidth - 4, 13, 2.5)
               .fillAndStroke("#f4f4f5", "#e4e4e7");
            doc.fillColor("#3f3f46")
               .text(text, tagX + 3, doc.y + 7, { width: textWidth });
          };

          if (personal.github) drawSocialTag(personal.github);
          if (personal.linkedin) drawSocialTag(personal.linkedin);

          doc.y = Math.max(leftEndY, doc.y + 25) + 8;

          // Summary box
          if (personal.summary) {
            const summaryBoxY = doc.y;
            doc.font(fontRegular).fontSize(sizeBody - 0.5);
            const textHeight = doc.heightOfString(personal.summary, { width: w - 20, lineGap: lineGapValue });
            
            doc.roundedRect(lx, summaryBoxY, w, textHeight + 14, 6)
               .fillAndStroke("#fafafa", "#f4f4f5"); // bg-zinc-50/50, border-zinc-100/50
            
            doc.fillColor("#4b5563")
               .text(personal.summary, lx + 10, summaryBoxY + 7, { width: w - 20, align: "justify", lineGap: lineGapValue });
            
            doc.y = summaryBoxY + textHeight + 22;
          }
        }
      };

      const renderExperience = (w = doc.page.width - 2 * margin, lx = margin) => {
        if (!content.experience || content.experience.length === 0) return;

        drawSectionHeader("Professional Experience", w, lx);
        
        content.experience.forEach((item) => {
          ensureSpace(55);
          const startY = doc.y;

          // Creative template timeline line and dot
          if (templateSlug === "creative") {
            const lineX = lx + 4;
            doc.circle(lineX, startY + 6, 2.5).fill(primaryColor);
          }

          const textIndent = templateSlug === "creative" ? 14 : 0;
          const contentWidth = w - textIndent;

          // Position & Company
          doc.fillColor(textColor)
             .font(fontBold)
             .fontSize(sizeBody);
          
          const positionCompanyStr = templateSlug === "corporate"
            ? `${item.position.toUpperCase()} | ${item.company}`
            : `${item.position} | ${item.company}`;

          doc.text(positionCompanyStr, lx + textIndent, startY, {
            width: contentWidth * 0.65,
          });
          const leftY = doc.y;

          // Dates & Location
          const dateStr = `${item.startDate || ""} — ${item.current ? "Present" : item.endDate || ""}`;
          const locStr = item.location ? ` (${item.location})` : "";
          
          doc.fillColor(grayColor)
             .font(fontItalic)
             .fontSize(sizeMeta);
          
          if (templateSlug === "startup") {
            // Startup date badge style
            const dateBadgeStr = `${item.startDate} – ${item.current ? "Present" : item.endDate}`;
            doc.text(dateBadgeStr, lx + textIndent, startY, {
              align: "right",
              width: contentWidth,
            });
          } else {
            doc.text(`${dateStr}${locStr}`, lx + textIndent, startY, {
              align: "right",
              width: contentWidth,
            });
          }
          const rightY = doc.y;

          doc.y = Math.max(leftY, rightY) + 2;

          if (templateSlug === "startup" && item.location) {
            doc.fillColor(grayColor)
               .font(fontBold)
               .fontSize(sizeMeta)
               .text(`${item.company}  •  ${item.location}`, lx + textIndent, doc.y);
            doc.y += 2;
          }

          // Bullet points
          if (item.description) {
            const bullets = item.description
              .split("\n")
              .filter((line) => line.trim().length > 0);

            const descIndent = templateSlug === "startup" ? 10 : 0;
            const bulletStartY = doc.y;

            bullets.forEach((bullet) => {
              ensureSpace(18);
              let cleanBullet = bullet.trim();
              if (cleanBullet.startsWith("•") || cleanBullet.startsWith("-") || cleanBullet.startsWith("*")) {
                cleanBullet = cleanBullet.substring(1).trim();
              }

              doc.fillColor(textColor)
                 .font(fontRegular)
                 .fontSize(sizeBody)
                 .text(`  •  ${cleanBullet}`, lx + textIndent + descIndent, doc.y, {
                   width: contentWidth - descIndent,
                   lineGap: lineGapValue,
                   paragraphGap: 1.5,
                 });
            });

            // Draw Startup vertical left border for bullets
            if (templateSlug === "startup") {
              const bulletEndY = doc.y;
              doc.strokeColor("#e5e7eb")
                 .lineWidth(1)
                 .moveTo(lx + textIndent + 2, bulletStartY + 2)
                 .lineTo(lx + textIndent + 2, bulletEndY - 2)
                 .stroke();
            }

            // Draw Creative vertical timeline line segment
            if (templateSlug === "creative") {
              const bulletEndY = doc.y;
              doc.strokeColor("#e5e7eb")
                 .lineWidth(1.5)
                 .moveTo(lx + 4, startY + 10)
                 .lineTo(lx + 4, bulletEndY)
                 .stroke();
            }
          }
          doc.moveDown(0.4);
        });
      };

      const renderEducation = (w = doc.page.width - 2 * margin, lx = margin) => {
        if (!content.education || content.education.length === 0) return;

        drawSectionHeader("Education", w, lx);

        if (templateSlug === "startup") {
          // Elegant 2-column cards layout for education
          const cardWidth = w * 0.48;
          const cardGap = w * 0.04;

          for (let i = 0; i < content.education.length; i += 2) {
            ensureSpace(70);
            const edu1 = content.education[i];
            const edu2 = content.education[i + 1];
            
            const startY = doc.y;
            let height1 = 65;
            let height2 = 65;

            // Calculate card 1 height
            doc.font(fontBold).fontSize(sizeBody);
            const titleHeight1 = doc.heightOfString(edu1.degree, { width: cardWidth - 16 });
            const instHeight1 = doc.heightOfString(`${edu1.institution} | ${edu1.location}`, { width: cardWidth - 16 });
            height1 = titleHeight1 + instHeight1 + 35;

            // Draw card 1
            doc.roundedRect(lx, startY, cardWidth, height1, 6)
               .fillAndStroke("#fafafa", "#e4e4e7"); // bg-zinc-50, border-zinc-200

            doc.fillColor(textColor)
               .font(fontBold)
               .fontSize(sizeBody)
               .text(edu1.degree, lx + 8, startY + 8, { width: cardWidth - 16 });
            
            doc.fillColor(grayColor)
               .font(fontRegular)
               .fontSize(sizeMeta)
               .text(edu1.fieldOfStudy || "", lx + 8, doc.y + 2, { width: cardWidth - 16 });

            doc.fillColor(grayColor)
               .font(fontRegular)
               .fontSize(sizeMeta - 1)
               .text(`${edu1.institution} | ${edu1.location}`, lx + 8, doc.y + 4, { width: cardWidth - 16 });

            const edu1DateStr = `${edu1.startDate || ""} – ${edu1.endDate || ""}`;
            doc.fillColor(grayColor)
               .font(fontBold)
               .fontSize(sizeMeta - 1)
               .text(edu1DateStr, lx + 8, startY + height1 - 15, { width: cardWidth - 16 });
            if (edu1.gpa) {
              doc.text(`GPA: ${edu1.gpa}`, lx + 8, startY + height1 - 15, { width: cardWidth - 16, align: "right" });
            }

            // Draw card 2 if exists
            if (edu2) {
              doc.font(fontBold).fontSize(sizeBody);
              const titleHeight2 = doc.heightOfString(edu2.degree, { width: cardWidth - 16 });
              const instHeight2 = doc.heightOfString(`${edu2.institution} | ${edu2.location}`, { width: cardWidth - 16 });
              height2 = titleHeight2 + instHeight2 + 35;

              const card2X = lx + cardWidth + cardGap;
              doc.roundedRect(card2X, startY, cardWidth, height2, 6)
                 .fillAndStroke("#fafafa", "#e4e4e7");

              doc.fillColor(textColor)
                 .font(fontBold)
                 .fontSize(sizeBody)
                 .text(edu2.degree, card2X + 8, startY + 8, { width: cardWidth - 16 });

              doc.fillColor(grayColor)
                 .font(fontRegular)
                 .fontSize(sizeMeta)
                 .text(edu2.fieldOfStudy || "", card2X + 8, doc.y + 2, { width: cardWidth - 16 });

              doc.fillColor(grayColor)
                 .font(fontRegular)
                 .fontSize(sizeMeta - 1)
                 .text(`${edu2.institution} | ${edu2.location}`, card2X + 8, doc.y + 4, { width: cardWidth - 16 });

              const edu2DateStr = `${edu2.startDate || ""} – ${edu2.endDate || ""}`;
              doc.fillColor(grayColor)
                 .font(fontBold)
                 .fontSize(sizeMeta - 1)
                 .text(edu2DateStr, card2X + 8, startY + height2 - 15, { width: cardWidth - 16 });
              if (edu2.gpa) {
                doc.text(`GPA: ${edu2.gpa}`, card2X + 8, startY + height2 - 15, { width: cardWidth - 16, align: "right" });
              }
            }

            doc.y = startY + Math.max(height1, height2) + 8;
          }
        } else {
          // Standard education layout
          content.education.forEach((item) => {
            ensureSpace(45);
            const startY = doc.y;

            const textIndent = templateSlug === "creative" ? 14 : 0;
            const contentWidth = w - textIndent;

            if (templateSlug === "creative") {
              const lineX = lx + 4;
              doc.circle(lineX, startY + 6, 2.5).fill(primaryColor);
            }

            const fieldStr = item.fieldOfStudy ? `: ${item.fieldOfStudy}` : "";
            const degreeStr = templateSlug === "corporate"
              ? `${item.degree || ""}${fieldStr}`.toUpperCase()
              : `${item.degree || ""}${fieldStr}`;

            doc.fillColor(textColor)
               .font(fontBold)
               .fontSize(sizeBody)
               .text(`${degreeStr} | ${item.institution || ""}`, lx + textIndent, startY, {
                 width: contentWidth * 0.65,
               });
            const leftY = doc.y;

            const eduDateStr = `${item.startDate || ""} — ${item.endDate || ""}`;
            const eduLocStr = item.location ? ` (${item.location})` : "";
            
            doc.fillColor(grayColor)
               .font(fontItalic)
               .fontSize(sizeMeta)
               .text(`${eduDateStr}${eduLocStr}`, lx + textIndent, startY, {
                 align: "right",
                 width: contentWidth,
               });
            const rightY = doc.y;

            doc.y = Math.max(leftY, rightY) + 2;

            if (item.gpa) {
              doc.fillColor(grayColor)
                 .font(fontRegular)
                 .fontSize(sizeMeta)
                 .text(`GPA: ${item.gpa}`, lx + textIndent);
            }

            if (templateSlug === "creative") {
              const endY = doc.y;
              doc.strokeColor("#e5e7eb")
                 .lineWidth(1.5)
                 .moveTo(lx + 4, startY + 10)
                 .lineTo(lx + 4, endY)
                 .stroke();
            }

            doc.moveDown(0.4);
          });
        }
      };

      const renderProjects = (w = doc.page.width - 2 * margin, lx = margin) => {
        if (!content.projects || content.projects.length === 0) return;

        drawSectionHeader("Projects", w, lx);

        content.projects.forEach((item) => {
          ensureSpace(50);
          const startY = doc.y;

          const textIndent = templateSlug === "creative" ? 14 : 0;
          const contentWidth = w - textIndent;

          if (templateSlug === "creative") {
            const lineX = lx + 4;
            doc.circle(lineX, startY + 6, 2.5).fill(primaryColor);
          }

          // Project Title
          const nameStr = templateSlug === "corporate" ? item.name?.toUpperCase() : item.name;
          doc.fillColor(textColor)
             .font(fontBold)
             .fontSize(sizeBody)
             .text(nameStr || "", lx + textIndent, startY, {
               width: contentWidth * 0.65,
             });
          const leftY = doc.y;

          // Technical tags / URL string
          if (templateSlug !== "startup" && templateSlug !== "developer") {
            const techStr = item.technologies && item.technologies.length > 0
              ? `[${item.technologies.join(", ")}]`
              : item.url || "";

            doc.fillColor(grayColor)
               .font(fontItalic)
               .fontSize(sizeMeta)
               .text(techStr, lx + textIndent, startY, {
                 align: "right",
                 width: contentWidth,
               });
          } else if (item.url) {
            const linkStr = templateSlug === "developer" ? "git_link" : "Explore Project →";
            doc.fillColor(primaryColor)
               .font(fontItalic)
               .fontSize(sizeMeta)
               .text(linkStr, lx + textIndent, startY, {
                 align: "right",
                 width: contentWidth,
               });
          }
          const rightY = doc.y;

          doc.y = Math.max(leftY, rightY) + 2;

          if (item.description) {
            doc.fillColor(textColor)
               .font(fontRegular)
               .fontSize(sizeBody)
               .text(item.description, lx + textIndent, doc.y, {
                 width: contentWidth,
                 lineGap: lineGapValue,
               });
          }

          // Monospace labels for Developer template
          if (templateSlug === "developer" && item.technologies && item.technologies.length > 0) {
            doc.y += 2;
            let badgeX = lx + textIndent;
            doc.font("Courier").fontSize(sizeMeta - 1.5);
            item.technologies.forEach((tech) => {
              const badgeW = doc.widthOfString(tech) + 8;
              if (badgeX + badgeW > lx + contentWidth) {
                badgeX = lx + textIndent;
                doc.y += 15;
              }
              doc.roundedRect(badgeX, doc.y + 3, badgeW - 3, 11, 1.5)
                 .fillAndStroke("#fafafa", "#e4e4e7");
              doc.fillColor("#4b5563")
                 .text(tech, badgeX + 3, doc.y + 5.5, { width: badgeW });
              badgeX += badgeW + 3;
            });
            doc.y += 15;
          }

          // Solid primary colored badges for Startup template
          if (templateSlug === "startup" && item.technologies && item.technologies.length > 0) {
            doc.y += 2;
            let badgeX = lx + textIndent;
            doc.font(fontBold).fontSize(sizeMeta - 1.5);
            item.technologies.forEach((tech) => {
              const badgeW = doc.widthOfString(tech) + 8;
              if (badgeX + badgeW > lx + contentWidth) {
                badgeX = lx + textIndent;
                doc.y += 15;
              }
              doc.roundedRect(badgeX, doc.y + 3, badgeW - 3, 11, 2)
                 .fill(primaryColor);
              doc.fillColor("#ffffff")
                 .text(tech, badgeX + 3, doc.y + 5.5, { width: badgeW });
              badgeX += badgeW + 3;
            });
            doc.y += 15;
          }

          if (templateSlug === "creative") {
            const endY = doc.y;
            doc.strokeColor("#e5e7eb")
               .lineWidth(1.5)
               .moveTo(lx + 4, startY + 10)
               .lineTo(lx + 4, endY)
               .stroke();
          }

          doc.moveDown(0.4);
        });
      };

      const renderSkills = (w = doc.page.width - 2 * margin, lx = margin) => {
        if (!content.skills || content.skills.length === 0) return;
        const hasSkills = content.skills.some((cat) => cat.items && cat.items.length > 0);
        if (!hasSkills) return;

        drawSectionHeader("Technical Skills", w, lx);

        content.skills.forEach((skillCat) => {
          if (skillCat.items && skillCat.items.length > 0) {
            ensureSpace(20);
            const startY = doc.y;

            if (templateSlug === "corporate") {
              doc.fillColor(grayColor)
                 .font(fontBold)
                 .fontSize(sizeBody - 0.5)
                 .text(skillCat.category.toUpperCase(), lx, startY, { width: w * 0.25 });
              
              doc.fillColor(textColor)
                 .font(fontRegular)
                 .fontSize(sizeBody)
                 .text(skillCat.items.join(", "), lx + w * 0.25, startY, { width: w * 0.75 });
              
              doc.y += 3;
            } else if (templateSlug === "developer") {
              doc.fillColor(grayColor)
                 .font(fontRegular === "Courier" ? "Courier-Bold" : fontBold)
                 .fontSize(sizeMeta)
                 .text(skillCat.category.toUpperCase(), lx);
              
              doc.y += 2;
              let badgeX = lx;
              doc.font("Courier").fontSize(sizeMeta - 1.5);
              skillCat.items.forEach((item) => {
                const itemW = doc.widthOfString(item) + 10;
                if (badgeX + itemW > lx + w) {
                  badgeX = lx;
                  doc.y += 14;
                }
                doc.roundedRect(badgeX, doc.y + 3, itemW - 4, 11, 2)
                   .fillAndStroke("#fafafa", "#e4e4e7");
                doc.fillColor("#374151")
                   .text(item, badgeX + 3, doc.y + 5, { width: itemW });
                badgeX += itemW + 2;
              });
              doc.y += 18;
            } else if (templateSlug === "startup") {
              doc.fillColor(grayColor)
                 .font(fontBold)
                 .fontSize(sizeMeta)
                 .text(skillCat.category.toUpperCase(), lx);
              
              doc.y += 2;
              let badgeX = lx;
              doc.font(fontRegular).fontSize(sizeMeta - 1);
              skillCat.items.forEach((item) => {
                const itemW = doc.widthOfString(item) + 12;
                if (badgeX + itemW > lx + w) {
                  badgeX = lx;
                  doc.y += 14;
                }
                doc.roundedRect(badgeX, doc.y + 3, itemW - 4, 11, 2.5)
                   .fillAndStroke("#fafafa", "#e4e4e7");
                doc.fillColor("#4b5563")
                   .text(item, badgeX + 4, doc.y + 5, { width: itemW });
                badgeX += itemW + 2;
              });
              doc.y += 18;
            } else if (templateSlug === "creative") {
              doc.fillColor(grayColor)
                 .font(fontBold)
                 .fontSize(sizeMeta)
                 .text(skillCat.category.toUpperCase(), lx);
              
              doc.fillColor(textColor)
                 .font(fontBold)
                 .fontSize(sizeBody)
                 .text(skillCat.items.join("  •  "), lx, doc.y + 1, { width: w });
              
              doc.moveDown(0.4);
            } else {
              // Minimal style
              doc.fillColor(textColor)
                 .font(fontBold)
                 .fontSize(sizeBody)
                 .text(`${skillCat.category}: `, lx, doc.y, { continued: true })
                 .font(fontRegular)
                 .text(skillCat.items.join(", "));
              doc.moveDown(0.3);
            }
          }
        });
      };

      const renderLanguages = (w = doc.page.width - 2 * margin, lx = margin) => {
        if (!content.languages || content.languages.length === 0) return;

        drawSectionHeader("Languages", w, lx);
        ensureSpace(20);

        if (templateSlug === "developer") {
          content.languages.forEach((lang) => {
            doc.fillColor(textColor)
               .font(fontBold)
               .fontSize(sizeBody)
               .text(lang.name, lx, doc.y, { continued: true })
               .font("Courier")
               .fontSize(sizeMeta)
               .text(` – ${lang.proficiency}`);
            doc.y += 1;
          });
          doc.moveDown(0.3);
        } else if (templateSlug === "corporate") {
          const langParts = content.languages.map(
            (lang) => `${lang.name.toUpperCase()} (${lang.proficiency.toLowerCase()})`
          );
          doc.fillColor(textColor)
             .font(fontBold)
             .fontSize(sizeBody)
             .text(langParts.join("   |   "), lx);
          doc.moveDown(0.4);
        } else if (templateSlug === "creative" || templateSlug === "startup") {
          let badgeX = lx;
          doc.font(fontBold).fontSize(sizeMeta - 1);
          content.languages.forEach((lang) => {
            const label = `${lang.name} (${lang.proficiency})`;
            const labelW = doc.widthOfString(label) + 12;
            if (badgeX + labelW > lx + w) {
              badgeX = lx;
              doc.y += 14;
            }
            doc.roundedRect(badgeX, doc.y, labelW - 4, 13, 2.5)
               .fillAndStroke("#f4f4f5", "#e4e4e7");
            doc.fillColor("#3f3f46")
               .text(label, badgeX + 4, doc.y + 2, { width: labelW });
            badgeX += labelW + 2;
          });
          doc.y += 18;
        } else {
          const langParts = content.languages.map(
            (lang) => `${lang.name} (${lang.proficiency})`
          );
          doc.fillColor(textColor)
             .font(fontRegular)
             .fontSize(sizeBody)
             .text(langParts.join(",  "), lx);
          doc.moveDown(0.4);
        }
      };

      const renderCustomSections = (w = doc.page.width - 2 * margin, lx = margin, targetSectionKey = "customSections") => {
        if (!content.customSections || content.customSections.length === 0) return;
        const targetSecId = targetSectionKey.startsWith("custom-") ? targetSectionKey.replace("custom-", "") : null;

        content.customSections.forEach((sec) => {
          if (targetSecId && sec.id !== targetSecId) return;

          if (sec.items && sec.items.length > 0) {
            drawSectionHeader(sec.title, w, lx);

            sec.items.forEach((item) => {
              ensureSpace(50);
              const startY = doc.y;

              const textIndent = templateSlug === "creative" ? 14 : 0;
              const contentWidth = w - textIndent;

              if (templateSlug === "creative") {
                const lineX = lx + 4;
                doc.circle(lineX, startY + 6, 2.5).fill(primaryColor);
              }

              // Item Title
              const itemTitle = templateSlug === "corporate" ? item.title?.toUpperCase() : item.title;
              doc.fillColor(textColor)
                 .font(fontBold)
                 .fontSize(sizeBody)
                 .text(itemTitle || "", lx + textIndent, startY, {
                   width: contentWidth * 0.65,
                 });
              const leftY = doc.y;

              // Subtitle / Date details
              const rightParts = [];
              if (item.subtitle) rightParts.push(item.subtitle);
              if (item.date) rightParts.push(item.date);
              const rightStr = rightParts.join(" | ");

              doc.fillColor(grayColor)
                 .font(fontItalic)
                 .fontSize(sizeMeta)
                 .text(rightStr, lx + textIndent, startY, {
                   align: "right",
                   width: contentWidth,
                 });
              const rightY = doc.y;

              doc.y = Math.max(leftY, rightY) + 2;

              if (item.description) {
                const bulletLines = item.description
                  .split("\n")
                  .filter((line) => line.trim().length > 0);

                const descIndent = templateSlug === "startup" ? 10 : 0;
                const bulletStartY = doc.y;

                bulletLines.forEach((bulletLine) => {
                  ensureSpace(18);
                  let cleanLine = bulletLine.trim();
                  if (cleanLine.startsWith("•") || cleanLine.startsWith("-") || cleanLine.startsWith("*")) {
                    cleanLine = cleanLine.substring(1).trim();
                  }

                  doc.fillColor(textColor)
                     .font(fontRegular)
                     .fontSize(sizeBody)
                     .text(`  •  ${cleanLine}`, lx + textIndent + descIndent, doc.y, {
                       width: contentWidth - descIndent,
                       lineGap: lineGapValue,
                       paragraphGap: 1.5,
                     });
                });

                // Draw Startup vertical left border
                if (templateSlug === "startup") {
                  const bulletEndY = doc.y;
                  doc.strokeColor("#e5e7eb")
                     .lineWidth(1)
                     .moveTo(lx + textIndent + 2, bulletStartY + 2)
                     .lineTo(lx + textIndent + 2, bulletEndY - 2)
                     .stroke();
                }

                // Draw Creative vertical timeline line segment
                if (templateSlug === "creative") {
                  const bulletEndY = doc.y;
                  doc.strokeColor("#e5e7eb")
                     .lineWidth(1.5)
                     .moveTo(lx + 4, startY + 10)
                     .lineTo(lx + 4, bulletEndY)
                     .stroke();
                }
              }
              doc.moveDown(0.4);
            });
          }
        });
      };

      // ----------------------------------------------------
      // HIGH FIDELITY TEMPLATE COORDINATION
      // ----------------------------------------------------

      const drawTwoColumns = (
        drawLeft: (width: number, x: number) => void,
        drawRight: (width: number, x: number) => void,
        leftRatio = 0.33,
        gap = 18
      ) => {
        const totalWidth = doc.page.width - 2 * margin;
        const col1Width = totalWidth * leftRatio - gap / 2;
        const col2Width = totalWidth * (1 - leftRatio) - gap / 2;
        
        const col1X = margin;
        const col2X = margin + col1Width + gap;
        
        const columnStartY = doc.y;
        const startPageIndex = doc.bufferedPageRange().start + doc.bufferedPageRange().count - 1;
        
        // Draw Left Column
        drawLeft(col1Width, col1X);
        const finalLeftY = doc.y;
        const leftPageIndex = doc.bufferedPageRange().start + doc.bufferedPageRange().count - 1;
        
        // Switch back to start page
        doc.switchToPage(startPageIndex);
        doc.y = columnStartY;
        
        // Draw Right Column
        drawRight(col2Width, col2X);
        const finalRightY = doc.y;
        const rightPageIndex = doc.bufferedPageRange().start + doc.bufferedPageRange().count - 1;
        
        // Exclude / determine furthest page
        const maxPageIndex = Math.max(leftPageIndex, rightPageIndex);
        doc.switchToPage(maxPageIndex);
        
        if (leftPageIndex === rightPageIndex) {
          doc.y = Math.max(finalLeftY, finalRightY);
        } else if (leftPageIndex > rightPageIndex) {
          doc.switchToPage(leftPageIndex);
          doc.y = finalLeftY;
        } else {
          doc.switchToPage(rightPageIndex);
          doc.y = finalRightY;
        }

        // Draw vertical column divider for developer template
        if (templateSlug === "developer") {
          const dividerX = col1X + col1Width + gap / 2;
          const maxEndY = doc.y;
          doc.switchToPage(startPageIndex);
          doc.strokeColor("#e5e7eb")
             .lineWidth(0.8)
             .moveTo(dividerX, columnStartY)
             .lineTo(dividerX, maxEndY)
             .stroke();
          doc.switchToPage(maxPageIndex);
          doc.y = maxEndY;
        }
      };

      // 1. Draw Global Personal Details Header
      renderPersonalHeader();

      // 2. Arrange Sections based on Layout Style (Side-by-side vs Linear)
      const activeSections = sectionOrder || ["experience", "education", "projects", "skills", "languages", "customSections"];

      if (templateSlug === "developer") {
        // Developer uses: Left Column = Skills, Languages, Education. Right Column = Experience, Projects, Custom Sections.
        const leftKeys = ["skills", "languages", "education"];
        const rightKeys = ["experience", "projects", "customSections"];

        drawTwoColumns(
          (w, lx) => {
            activeSections.forEach((sectionKey) => {
              if (leftKeys.includes(sectionKey)) {
                if (sectionKey === "skills") renderSkills(w, lx);
                if (sectionKey === "languages") renderLanguages(w, lx);
                if (sectionKey === "education") renderEducation(w, lx);
              }
            });
          },
          (w, lx) => {
            activeSections.forEach((sectionKey) => {
              if (rightKeys.includes(sectionKey) || sectionKey.startsWith("custom-")) {
                if (sectionKey === "experience") renderExperience(w, lx);
                if (sectionKey === "projects") renderProjects(w, lx);
                if (sectionKey === "customSections" || sectionKey.startsWith("custom-")) {
                  renderCustomSections(w, lx, sectionKey);
                }
              }
            });
          },
          0.33,
          18
        );
      } 
      else if (templateSlug === "creative") {
        // Creative uses: Left Column = Experience, Custom Sections. Right Column = Skills, Projects, Education, Languages.
        const leftKeys = ["experience", "customSections"];
        const rightKeys = ["skills", "projects", "education", "languages"];

        drawTwoColumns(
          (w, lx) => {
            activeSections.forEach((sectionKey) => {
              if (leftKeys.includes(sectionKey) || sectionKey.startsWith("custom-")) {
                if (sectionKey === "experience") renderExperience(w, lx);
                if (sectionKey === "customSections" || sectionKey.startsWith("custom-")) {
                  renderCustomSections(w, lx, sectionKey);
                }
              }
            });
          },
          (w, lx) => {
            activeSections.forEach((sectionKey) => {
              if (rightKeys.includes(sectionKey)) {
                if (sectionKey === "skills") renderSkills(w, lx);
                if (sectionKey === "projects") renderProjects(w, lx);
                if (sectionKey === "education") renderEducation(w, lx);
                if (sectionKey === "languages") renderLanguages(w, lx);
              }
            });
          },
          0.58, // Journey is col-span-7, right side is col-span-5 = 7/12 = 0.58
          18
        );
      } 
      else {
        // Symmetrical Linear Layouts (minimal, corporate, startup)
        activeSections.forEach((sectionKey) => {
          if (sectionKey === "personal") return;
          if (sectionKey === "experience") renderExperience();
          if (sectionKey === "education") renderEducation();
          if (sectionKey === "projects") renderProjects();
          if (sectionKey === "skills") renderSkills();
          if (sectionKey === "languages") renderLanguages();
          if (sectionKey === "customSections" || sectionKey.startsWith("custom-")) {
            renderCustomSections(doc.page.width - 2 * margin, margin, sectionKey);
          }
        });
      }

      doc.end();
    });

    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(
          resume.title || "resume"
        )}.pdf"`,
      },
    });
  } catch (error) {
    console.error("PDF generation api error:", error);
    return NextResponse.json(
      { error: "PDF generation failed. Fallback to client print." },
      { status: 500 }
    );
  }
}
