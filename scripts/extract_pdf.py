import fitz  # PyMuPDF
import os
import json

def process_pdf(pdf_path, output_dir="public/documents"):
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    doc = fitz.open(pdf_path)
    base_name = os.path.basename(pdf_path).replace(".pdf", "")
    
    print(f"Extraction de {len(doc)} pages...")
    
    extracted_data = []

    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        # Zoom 2.0 pour une haute qualité (SVT)
        mat = fitz.Matrix(2.0, 2.0)
        pix = page.get_pixmap(matrix=mat)
        
        img_filename = f"{base_name}_p{page_num+1}.jpg"
        img_path = os.path.join(output_dir, img_filename)
        pix.save(img_path)
        
        print(f"Page {page_num+1} sauvée : {img_filename}")
        
        # Préparation d'un template JSON pour l'utilisateur
        extracted_data.append({
            "theme": "A DEFINIR",
            "pageImage": f"/documents/{img_filename}",
            "documents": [],
            "mcqs": [],
            "editorial": []
        })

    # Sauvegarde du template JSON
    json_path = f"{base_name}_template.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(extracted_data, f, indent=4, ensure-ascii=False)
        
    print(f"\nTerminé !")
    print(f"1. Images dans : {output_dir}")
    print(f"2. Template JSON généré : {json_path}")
    print("Conseil : Donnez ce fichier template à l'IA web pour qu'elle le remplisse.")

if __name__ == "__main__":
    path = input("Glissez votre PDF ici (ou entrez le chemin) : ").strip().replace('"', '')
    process_pdf(path)
