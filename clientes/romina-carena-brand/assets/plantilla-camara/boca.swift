// boca.swift <video> <t0> <t1> <fps> → t  apertura_boca  apertura_ojos  ancho_boca (relativos al ancho de la cara)
// Para elegir cuadros de portada con la boca cerrada / sonrisa y los ojos abiertos.
import AVFoundation; import Vision
let a = CommandLine.arguments
let g = AVAssetImageGenerator(asset: AVURLAsset(url: URL(fileURLWithPath: a[1]))); g.appliesPreferredTrackTransform = true
g.requestedTimeToleranceBefore = .zero; g.requestedTimeToleranceAfter = .zero
let t0 = Double(a[2])!, t1 = Double(a[3])!, fps = Double(a[4])!
func span(_ p: [CGPoint], _ y: Bool) -> Double { let v = p.map { Double(y ? $0.y : $0.x) }; return (v.max() ?? 0) - (v.min() ?? 0) }
var t = t0
while t <= t1 + 1e-6 {
  defer { t += 1.0 / fps }
  guard let img = try? g.copyCGImage(at: CMTime(seconds: t, preferredTimescale: 6000), actualTime: nil) else { continue }
  let r = VNDetectFaceLandmarksRequest(); try? VNImageRequestHandler(cgImage: img).perform([r])
  guard let f = (r.results ?? []).max(by: { $0.boundingBox.width < $1.boundingBox.width }), let lm = f.landmarks,
        let il = lm.innerLips?.normalizedPoints, let ol = lm.outerLips?.normalizedPoints,
        let le = lm.leftEye?.normalizedPoints, let re = lm.rightEye?.normalizedPoints else { continue }
  print(String(format: "%.2f %.3f %.3f %.3f", t, span(il, true), (span(le, true) / max(span(le, false), 1e-3) + span(re, true) / max(span(re, false), 1e-3)) / 2, span(ol, false)))
}
