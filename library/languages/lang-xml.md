---
id: lang-xml
title: XML and XSLT
category: languages
tags: [xml, xslt, xpath, xsd, xmllint, saxon]
summary: Parse, validate, query and transform XML safely with XSD, XPath and XSLT, using xmllint, xsltproc or Saxon, with XXE disabled.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# XML and XSLT

**Use when:** handling XML feeds (sitemaps, RSS, product feeds, e-invoices like ZATCA UBL), SOAP, Office or Android XML files, or transforming XML into HTML, CSV or other XML.

## Quick start
```bash
xmllint --noout feed.xml                          # well-formed?
xmllint --noout --schema invoice.xsd invoice.xml  # valid against XSD?
xmllint --xpath 'count(//item)' feed.xml
xmllint --format feed.xml > pretty.xml
xsltproc to-html.xsl feed.xml > feed.html         # XSLT 1.0
java -jar saxon-he.jar -s:feed.xml -xsl:report.xsl -o:out.html   # XSLT 3.0
```

## Snippet
```xml
<!-- to-html.xsl: product feed to an HTML table, XSLT 1.0 (works in xsltproc and browsers) -->
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:g="http://base.google.com/ns/1.0">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <table>
      <tr><th>Title</th><th>Price</th></tr>
      <xsl:apply-templates select="//item[g:availability = 'in_stock']">
        <xsl:sort select="number(substring-before(g:price, ' '))" data-type="number" order="descending"/>
      </xsl:apply-templates>
    </table>
  </xsl:template>

  <xsl:template match="item">
    <tr>
      <td><xsl:value-of select="title"/></td>
      <td><xsl:value-of select="g:price"/></td>
    </tr>
  </xsl:template>
</xsl:stylesheet>
```
```python
# safe parsing in Python
from defusedxml.ElementTree import parse
root = parse("feed.xml").getroot()
ns = {"g": "http://base.google.com/ns/1.0"}
prices = [i.findtext("g:price", namespaces=ns) for i in root.iter("item")]
```

## Core moves
- Well-formed (syntax) is not valid (schema); check both with `xmllint`.
- Namespaces: match by URI, not prefix; declare the same URI with any prefix in XPath or XSLT.
- XPath basics: `//item`, `item[price > 100]`, `@id`, `text()`, `count()`, `normalize-space()`.
- XSLT is template matching: `xsl:template match`, `xsl:apply-templates`, `xsl:value-of`, `xsl:for-each`, `xsl:sort`.
- Use XSLT 3.0 (Saxon) for grouping (`xsl:for-each-group`), regex and JSON output.
- Always declare encoding (`<?xml version="1.0" encoding="UTF-8"?>`) and keep Arabic text in UTF-8.

## Pitfalls
- XML External Entities (XXE) let a file read local files or call URLs; use `defusedxml` in Python, disable DTDs in Java (`disallow-doctype-decl`) and .NET (`DtdProcessing.Prohibit`).
- A default namespace (`xmlns="..."`) makes `//item` match nothing in XPath 1.0; bind a prefix.
- Building XML with string concatenation breaks on `&` and `<`; use a library or escape properly.
- `xsltproc` and browsers support only XSLT 1.0; XSLT 2.0/3.0 code needs Saxon.
- Large files with DOM parsers exhaust memory; use streaming (`iterparse`, SAX, StAX).

## Done when
- [ ] Input and output pass `xmllint --noout` (and `--schema` where an XSD exists).
- [ ] Parser configuration has external entities and DTD loading disabled.
- [ ] Transform tested on a sample with namespaces and special characters.
- [ ] Output encoding is UTF-8 and Arabic renders correctly.
