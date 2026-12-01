// Recorte de Beatriz para carruseles (Vision) sin halo: cierra los huecos de la máscara (aros) y la erosiona.
//   swift recorte_beatriz.swift <foto.jpg> <salida.png> 19      (19 = erosión tras cerrar 14 px → borde ~5 px adentro)
import AppKit
import CoreImage
import Vision
let a = CommandLine.arguments
let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, nil)!
let cg = CGImageSourceCreateImageAtIndex(src, 0, nil)!
let W = cg.width, H = cg.height
let req = VNGeneratePersonSegmentationRequest(); req.qualityLevel = .accurate; req.outputPixelFormat = kCVPixelFormatType_OneComponent8
try VNImageRequestHandler(cgImage: cg, options: [:]).perform([req])
var m = CIImage(cvPixelBuffer: req.results!.first!.pixelBuffer)
m = m.transformed(by: CGAffineTransform(scaleX: CGFloat(W)/m.extent.width, y: CGFloat(H)/m.extent.height))
let ext = CGRect(x: 0, y: 0, width: W, height: H)
m = m.applyingFilter("CIMorphologyMaximum", parameters: ["inputRadius": 14.0]).cropped(to: ext)
m = m.applyingFilter("CIMorphologyMinimum", parameters: ["inputRadius": Double(a[3])!]).cropped(to: ext)
m = m.applyingGaussianBlur(sigma: 1.6).cropped(to: ext)
// cortar franja superior
let topCut = CIImage(color: .black).cropped(to: CGRect(x: 0, y: CGFloat(H) - 40, width: CGFloat(W), height: 40))
m = topCut.composited(over: m).cropped(to: ext)
let photo = CIImage(cgImage: cg)
let cut = photo.applyingFilter("CIBlendWithMask", parameters: [kCIInputBackgroundImageKey: CIImage(color: .clear).cropped(to: ext), kCIInputMaskImageKey: m])
try CIContext().writePNGRepresentation(of: cut, to: URL(fileURLWithPath: a[2]), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("ok")
