# Liquid filter used by the news lists: drops emoji from post excerpts
# (the posts keep them; they come from the original LinkedIn text).
module StripEmojiFilter
  EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2190}-\u{21FF}\u{FE0F}\u{200D}]/

  def strip_emoji(input)
    input.to_s.gsub(EMOJI, '').gsub(/[ \t]{2,}/, ' ').strip
  end
end

Liquid::Template.register_filter(StripEmojiFilter)
